/** Slides 4–10: hypotheses, design, replication, platforms, extension, weaknesses. */
import { exactRuns, fresh, MODEL, NAMES, plainGap, signed, tally, tallyHolm } from '../content/derive';
import { sizeList } from '../content/sizelist';
import { cite } from '../content/references';
import type { SlideDef } from '../lib/slide';
import { coverage, forest, scatter, scatterKey } from './charts';
import { enter, head, pendingBadge } from './shared';

export const hypothesesSlide: SlideDef = {
  id: 'hypotheses',
  steps: 0,
  source: `“Clearly better” = p &lt; 0.05, paired Wilcoxon test ${cite('wilcoxon')}, Holm correction ${cite('holm')} · results/hypotheses.md`,
  html: () => `
    ${head('03 — Hypotheses', 'What we expected, written down first')}
    <table class="hyp">
      <thead><tr><th></th><th>We expect</th><th>Counts if</th></tr></thead>
      <tbody>
        <tr data-in><td><b>H1</b></td><td>CRDA beats a plain model</td><td>clearly better</td></tr>
        <tr data-in><td><b>H2</b></td><td>We match the paper</td><td>within 5 points</td></tr>
        <tr data-in><td><b>H3a</b></td><td>Averaging 10 plain models helps on its own</td><td>clearly better</td></tr>
        <tr data-in><td><b>H3b</b></td><td>CRDA still beats that average</td><td>clearly better</td></tr>
      </tbody>
    </table>
    <p class="takeaway" data-in>We use a paired Wilcoxon test on 15 splits (p &lt; 0.05), plus a stricter Holm check for many tests.<br>Written on 27 November, before the 30 new results. We left out 4 results we had already seen.</p>`,
  build: enter,
};

export const designSlide: SlideDef = {
  id: 'design',
  steps: 0,
  source: `Authors’ code ${cite('code')}, unchanged · tuning with Optuna ${cite('optuna')} · datasets ${cite('concrete', 'energy', 'house', 'parkinsons', 'pmlb', 'wind', 'wine')}`,
  html: () => `
    ${head('04 — Study design', '34 of the paper’s 90 results')}
    <div class="split design">
      <div>${coverage()}</div>
      <ul class="why">
        <li data-in><b>Their code, unchanged</b>we chose which sizes to run, and slide 7 shows that can matter.</li>
        <li data-in><b>15 splits per result</b>the same as the authors, so we compare fairly.</li>
        <li data-in><b>Two models, with and without CRDA</b>a neural network and XGBoost.</li>
        <li data-in><b>Not every size</b>all five for two datasets, the smallest for the other seven, to fit our laptop time.</li>
        <li data-in><b>Four laptops</b>two Windows, two Mac. Each dataset ran on one laptop.</li>
      </ul>
    </div>`,
  build: enter,
};

export const replicationSlide: SlideDef = {
  id: 'replication',
  steps: 0,
  source: `Paper values: authors’ saved results for Table 1 ${cite('crda', 'code')} · negative = lower error · band = ±5 points`,
  html: () => {
    const h1 = tally('h1'), h2 = tally('h2');
    return `
    ${head('05 — Results', 'Most of the paper’s gains reproduce')}
    <div class="split fig">
      <figure class="plot chart" data-in>${scatter()}<figcaption class="key">${scatterKey()}</figcaption></figure>
      <div class="col">
        <div class="stat" data-in><b>${h2.yes}<i> of ${h2.of}</i></b><p>within 5 points of the paper</p></div>
        <div class="stat" data-in><b>${h1.yes}<i> of ${h1.of}</i></b><p>CRDA clearly beats a plain model<br><span>${tallyHolm('h1')} still hold after a stricter check</span></p></div>
        ${pendingBadge()}
      </div>
    </div>`;
  },
  build: enter,
};

export const sizeListSlide: SlideDef = {
  id: 'sizelist',
  steps: 0,
  source: `anik-mac-m2/EnergyEfficiency_diag_all_sizes · mean change in error, 15 seeds · paper: authors’ saved result ${cite('crda', 'code')}`,
  html: () => `
    ${head('06 — A gap we traced', 'Run alone, or in the full size list?')}
    <p class="setting" data-in>Energy Efficiency, neural network, 765 rows, on Anik’s Mac.</p>
    <div class="cards three">
      <div class="panel" data-in><p class="tag">Run alone</p><p class="big">${signed(sizeList.alone)}</p><p>765 rows only. Same plain error as the paper.</p></div>
      <div class="panel hl" data-in><p class="tag tag-cyan">Full size list</p><p class="big">${signed(sizeList.inList)}</p><p>153 to 765 rows in one run. CRDA errors equal to the authors’ on all 15 seeds at every size.</p></div>
      <div class="panel" data-in><p class="tag">Paper</p><p class="big">${signed(sizeList.paper)}</p><p>The authors’ saved result.</p></div>
    </div>
    <p class="takeaway" data-in><strong>Limits:</strong> one run, one Mac, neural network only. XGBoost and Windows not tested. We do not know the cause. Not one of the 30 new results.</p>`,
  build: enter,
};

export const platformsSlide: SlideDef = {
  id: 'platforms',
  steps: 0,
  source: `Per-seed errors compared with the authors’ saved files ${cite('code')} · new results only`,
  html: () => {
    const mac = exactRuns('Mac'), win = exactRuns('Windows');
    const winX = plainGap('Windows', 'xgboost'), winN = plainGap('Windows', 'mlp'), macX = plainGap('Mac', 'xgboost');
    const missed = fresh.filter((c) => !c.h2);
    return `
    ${head('07 — Where it differs', 'A match depends on the laptop')}
    <div class="cards two">
      <div class="panel" data-in><p class="tag">Mac</p><p class="big">${mac.yes}<i> of ${mac.of}</i></p><p>results give the authors’ CRDA numbers <b>exactly</b>.</p></div>
      <div class="panel" data-in><p class="tag">Windows</p><p class="big">${win.yes}<i> of ${win.of}</i></p><p>results match exactly. They are close, but not identical.</p></div>
    </div>
    <ul class="points">
      <li data-in>A Mac match mostly shows the code <b>repeats</b> on similar computers. That is weaker proof.</li>
      <li data-in>Plain models (no CRDA), exact matches: Windows neural network ${winN.exact} of ${winN.of}, Windows XGBoost ${winX.exact} of ${winX.of}, Mac XGBoost ${macX.exact} of ${macX.of}. We do not know why.</li>
      ${missed.map((c) => `<li data-in>Outside 5 points: ${NAMES[c.dataset]}, ${c.rows} rows, ${MODEL[c.model]}: ours ${signed(c.change)}, paper ${signed(c.paperChange)}.</li>`).join('')}
    </ul>
    ${pendingBadge()}`;
  },
  build: enter,
};

export const extensionSlide: SlideDef = {
  id: 'extension',
  steps: 0,
  source: `Our extension: results/scripts/run_plain_ensemble.py · filled mark = clearly better (p < 0.05) · vs the 10-model average`,
  html: () => {
    const a = tally('h3a'), n = tally('h3b', 'mlp'), x = tally('h3b', 'xgboost');
    return `
    ${head('08 — Our extra test: a fair comparison', 'CRDA gets 10 models. So we gave the plain model 10.')}
    <div class="cards two forests">
      <div data-in><h3>Neural network: clearly better in ${n.yes} of ${n.of}</h3><figure class="plot chart">${forest('mlp')}</figure></div>
      <div data-in><h3>XGBoost: clearly better in ${x.yes} of ${x.of}</h3><figure class="plot chart">${forest('xgboost')}</figure></div>
    </div>
    <p class="takeaway" data-in>Averaging alone helps in <strong>${a.yes} of ${a.of}</strong> results (${tallyHolm('h3a')} still hold after a stricter check).</p>
    ${pendingBadge()}`;
  },
  build: enter,
};

export const weaknessesSlide: SlideDef = {
  id: 'weaknesses',
  steps: 0,
  source: `Paper §5.1 and appendix; Table 1 caption ${cite('crda')} · code: src/experiment.py ${cite('code')} · full list: results/atul/problem_log.md`,
  html: () => {
    const mac = exactRuns('Mac');
    return `
    ${head('09 — Weaknesses we found', 'Four things a reader should know')}
    <div class="cards two weak">
      <div class="panel" data-in><h3>1 · An unfair comparison</h3><p>The code scores CRDA with 10 models but the plain model with 1. The paper describes one retrained model.</p><p class="so">Effect: part of the gain is averaging. Tested.</p></div>
      <div class="panel" data-in><h3>2 · A tuned setting is not used</h3><p>The weight for new rows is tuned, then not used by the 10 scoring models. We found no mention of it in the paper.</p><p class="so">Effect: unknown. Found by reading code.</p></div>
      <div class="panel" data-in><h3>3 · The safety check may be too easy</h3><p>It can test a copy of a row while the original row is used for training.</p><p class="so">Effect: likely favours CRDA. Not tested.</p></div>
      <div class="panel" data-in><h3>4 · Which computer?</h3><p>The paper names an Intel cloud server. Our Macs match its saved numbers exactly in ${mac.yes} of ${mac.of} results.</p><p class="so">The saved files may come from a Mac. Not proven.</p></div>
    </div>
    <p class="takeaway" data-in>To be fair: the paper says openly that Table 1 ignores the safety check.</p>`;
  },
  build: enter,
};
