/** Every slide number comes from data.json; these tests tie that file to the raw results. */
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { test } from 'node:test';
import { collect } from '../../scripts/collect';
import { data, exactRuns, fresh, tally, tallyHolm } from '../../src/content/derive';
import { sizeList } from '../../src/content/sizelist';
import { holm, wilcoxonLess } from '../../src/lib/stats';

test('data.json is up to date with the raw result files (run npm run collect)', () => {
  assert.deepEqual(data, JSON.parse(JSON.stringify(collect())));
});

test('every planned new result is either present or listed as pending', () => {
  assert.equal(fresh.length + data.pending.length, 30);
  assert.equal(data.cells.filter((c) => c.known).length, 6);
});

test('paper values match the table written before the runs (results/hypotheses.md)', () => {
  const plan = readFileSync(resolve('..', 'results', 'hypotheses.md'), 'utf8');
  for (const c of data.cells) {
    const row = plan.split(/\r?\n/).find((l) => l.startsWith(`| ${c.dataset}`) && l.includes(`| ${c.rows} |`));
    assert.ok(row, `${c.dataset} ${c.rows} is in the plan`);
    const [mlp, xgb] = row.split('|').slice(3, 5).map((v) => Number(v.replace('−', '-').replace('%', '').trim()));
    assert.ok(Math.abs((c.model === 'mlp' ? mlp : xgb) - c.paperChange) < 0.006, `${c.dataset} ${c.rows} ${c.model}`);
  }
});

// Counts checked separately with scipy for the first 22 cells; they stay true when Samim's arrive.
test('hypothesis counts for Alvi, Anik and Atul match the independent scipy check', () => {
  const cells = fresh.filter((c) => c.who !== 'Samim');
  assert.equal(cells.length, 22);
  assert.deepEqual([tally('h1', undefined, cells).yes, tally('h2', undefined, cells).yes, tally('h3a', undefined, cells).yes, tally('h3b', undefined, cells).yes], [19, 21, 17, 7]);
  assert.deepEqual([tallyHolm('h1', cells), tallyHolm('h3a', cells), tallyHolm('h3b', cells)], [15, 13, 6]);
  assert.deepEqual([exactRuns('Mac', cells), exactRuns('Windows', cells)], [{ yes: 11, of: 14 }, { yes: 0, of: 8 }]);
});

test('exact Wilcoxon and Holm behave as defined', () => {
  const up = Array.from({ length: 15 }, (_, i) => i + 1);
  assert.equal(wilcoxonLess(up.map(() => 0), up), 1 / 2 ** 15);
  assert.equal(wilcoxonLess(up, up.map(() => 0)), 1);
  assert.deepEqual(holm([0.01, 0.04, 0.03]), [true, false, false]);
});

test('claims worded on the slides still hold (reword the slide if this fails)', () => {
  assert.ok(tally('h2').yes > tally('h2').of / 2, '“Most of the paper’s gains reproduce”');
  assert.ok(tally('h3b', 'xgboost').yes < tally('h3b', 'xgboost').of / 4, '“for XGBoost we found no clear gain”: check the notes');
  assert.equal(exactRuns('Windows').yes, 0, '“close, not identical” on Windows');
});

test('“A gap we traced”: slide numbers match results/anik-mac-m2 and the paper’s saved seeds', () => {
  const base = resolve('..', 'results', 'anik-mac-m2');
  const rows = (path: string) => {
    const [head, ...lines] = readFileSync(path, 'utf8').trim().split(/\r?\n/);
    const keys = head.split(',');
    return lines.map((l) => Object.fromEntries(l.split(',').map((v, i) => [keys[i], Number(v)])));
  };
  const interim = (folder: string, size: number) => {
    const runs = readdirSync(resolve(base, folder)).filter((d) => d.startsWith('mlp_'));
    assert.equal(runs.length, 1, folder);
    return rows(resolve(base, folder, runs[0], 'interim_results', `EnergyEfficiency_sample_${size}_interim_results.csv`));
  };
  const paper = JSON.parse(readFileSync(resolve('data/paper.json'), 'utf8')).cells as Record<string, { change: number; seeds: [number, number, number][] }>;
  const same = (a: number, b: number) => Math.abs(a - b) <= 1e-9 * Math.abs(b);
  const mean = (v: number[]) => v.reduce((s, x) => s + x, 0) / v.length;

  const alone = interim('EnergyEfficiency_n765_15seeds', 765);
  const all = (size: number) => interim('EnergyEfficiency_diag_all_sizes', size);
  const p765 = paper['EnergyEfficiency|765|mlp'];
  assert.ok(Math.abs(mean(alone.map((r) => r.delta_mse)) - sizeList.alone) < 0.05);
  assert.ok(Math.abs(mean(all(765).map((r) => r.delta_mse)) - sizeList.inList) < 0.05);
  assert.ok(Math.abs(p765.change - sizeList.paper) < 0.05);
  // Alone: same plain error as the paper on every seed, CRDA error equal on none.
  assert.deepEqual([alone.filter((r, i) => same(r.mse, p765.seeds[i][1])).length, alone.filter((r, i) => same(r.aug_mse, p765.seeds[i][2])).length], [15, 0]);
  // Full list: plain and CRDA errors equal to the paper's on all 15 seeds at every size.
  for (const size of [153, 306, 459, 612, 765]) {
    const run = all(size), saved = paper[`EnergyEfficiency|${size}|mlp`].seeds;
    assert.equal(run.length, 15);
    assert.ok(run.every((r, i) => r.seed === saved[i][0] && same(r.mse, saved[i][1]) && same(r.aug_mse, saved[i][2])), `size ${size}`);
  }
});
