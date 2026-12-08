/** Slides 11–14: ethics, verdict and future work, who did what, references. */
import { toConfirm } from '../config/deck.config';
import { data, fresh, tally } from '../content/derive';
import { cite, references } from '../content/references';
import type { SlideDef } from '../lib/slide';
import { enter, head, pendingBadge } from './shared';

export const ethicsSlide: SlideDef = {
  id: 'ethics',
  steps: 0,
  source: `Paper’s compute and impact statements ${cite('crda')}, appendix M · our hours: run logs · Parkinson’s data ${cite('parkinsons')}`,
  html: () => {
    const worse = fresh.filter((c) => c.change > 0).length;
    return `
    ${head('10 — Ethics and responsible innovation', 'What could go wrong, and what we did')}
    <div class="cards two weak">
      <div class="panel" data-in><h3>People and privacy</h3><p>We recruited no one, so no consent forms. One dataset is from people with Parkinson’s disease. We use the public file and do not republish it.</p></div>
      <div class="panel" data-in><h3>Licences</h3><p>The authors’ code is open (MIT licence). We share our results, not their data.</p><p>Data: five datasets are CC BY 4.0 (Energy, Concrete, Parkinson’s, Wine, Satellite). Wind may be shared freely. CPU, Synthetic and House Price have no clear licence.</p>${toConfirm.dataLicences ? `<p><span class="placeholder">${toConfirm.dataLicences}</span></p>` : ''}</div>
      <div class="panel" data-in><h3>Energy</h3><p>The paper reports 13.6 hours, about 8 kWh and 0.28 kg CO₂. Our main runs took about <b>${data.runHours} laptop hours</b>; we did not measure energy.</p></div>
      <div class="panel" data-in><h3>Honest reporting and risk</h3><p>Hypotheses first, every result shown, misses included. CRDA can make errors worse (${worse} of our ${fresh.length} new results), which matters for important decisions.</p></div>
    </div>`;
  },
  build: enter,
};

export const verdictSlide: SlideDef = {
  id: 'verdict',
  steps: 0,
  source: 'Counts cover the new results only',
  html: () => {
    const h2 = tally('h2'), n = tally('h3b', 'mlp'), x = tally('h3b', 'xgboost');
    return `
    ${head('11 — Conclusion', 'It reproduces, but not all of the gain is CRDA’s')}
    <ul class="verdict">
      <li data-in><b>${h2.yes} of ${h2.of}</b><p>of our results are within 5 points of the paper.</p></li>
      <li data-in><b>${n.yes} of ${n.of}</b><p>neural network results where CRDA still clearly beats the 10-model average.</p></li>
      <li data-in><b>${x.yes} of ${x.of}</b><p>XGBoost results where it does the same.</p></li>
    </ul>
    <div class="cards two">
      <div class="panel" data-in><h3>Limits</h3><p>We ran 34 of the paper’s 90 results. Each dataset ran on one laptop, so dataset and laptop are mixed up. Exact Mac matches are not independent proof.</p></div>
      <div class="panel" data-in><h3>Next</h3><p>Use the tuned weight in the scoring models. Compare with one retrained model. Run all 90 results on one computer. Find out why Windows differs.</p></div>
    </div>
    <p class="takeaway" data-in>For readers: compare a new method with a fair baseline, here 10 plain models, before trusting a gain. These authors shared their code and results, which made this check possible.</p>
    ${pendingBadge()}`;
  },
  build: enter,
};

export const rolesSlide: SlideDef = {
  id: 'roles',
  steps: 0,
  source: 'Details in the Team Reflective Statement · AI assistance is described in our AI Accountability Statement',
  html: () => `
    ${head('12 — Who did what', 'Four people, four laptops')}
    <div class="cards four">
      <div class="panel" data-in><h3>Anik</h3><p>Repeated Energy Efficiency on a Mac: the 10-model test and the full size list.</p><p>Ran House Price, Wind and Wine Quality.</p></div>
      <div class="panel" data-in><h3>Alvi</h3><p>Ran Energy Efficiency at all five sizes.</p><p>Run scripts, group repository and slides.</p></div>
      <div class="panel" data-in><h3>Samim</h3><p>Ran Concrete Strength at all five sizes, and the safety-check test.</p><p>Statistics checks.</p></div>
      <div class="panel" data-in><h3>Atul</h3><p>Comparison table and problem log from reading the code.</p><p>Ran Synthetic, Satellite, CPU and Parkinson’s.</p></div>
    </div>
    <p class="takeaway" data-in>We shared one repository. Each person added their own runs, and every result was checked against the raw files.</p>`,
  build: enter,
};

export const referencesSlide: SlideDef = {
  id: 'references',
  steps: 0,
  html: () => `
    ${head('References', 'References')}
    <ol class="refs">${references.map((r, i) => `<li><span>[${i + 1}]</span><p>${r.text}</p></li>`).join('')}</ol>`,
  build: enter,
};
