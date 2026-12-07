# anik-mac-m2 / EnergyEfficiency_diag_all_sizes

A follow-up check on one odd result: on Anik's Mac, Energy Efficiency (neural network, 765 rows) gave a CRDA change of **−32.2 %**, but the authors saved **−28.3 %**. Here we ran the authors' whole size list in one go.

This folder is **not** part of the 30 results in the deck. Nothing in `analyse.py` or the deck reads it.

## What we ran

- **Run:** 27 Nov 2026, 15:43–16:03, on the same Mac as the other `anik-mac-m2` runs. The run log says 1178.63 s. The log is 1.7 MB and is not in the repository.
- **Code:** the authors' code at `811e82ef29f34488384bffaa2fccf7775810345e`, unmodified.
- **Settings:** the same as our Table 1 run (`results/scripts/run_table1.py`: neural network, 15 seeds, `hyperparam_tune=True`, `ignore_filter=True`, `random_seed=0`), except `sample_sizes` is the authors' full list `[153, 306, 459, 612, 765]` instead of `[765]` alone. `config.json` has the exact values. Its `results_dir` path points at a folder on Anik's laptop outside this repository.
- **Files:** `mlp_20261127-154329/`, copied unedited (`config.json`, `results.csv`, `interim_results/`, `params/`).

## Result

Compared per seed with the authors' saved `experiments/EnergyEfficiency/mlp_20250520-084830/interim_results/`:

| Run | Sizes in the run | Plain error equal to authors | CRDA error equal to authors | Change in error, mean of 15 seeds |
|---|---|---|---|---|
| This folder | 153, 306, 459, 612, 765 | 15 of 15 at every size | 15 of 15 at every size | 765 rows: **−28.3 %** (authors −28.3 %) |
| Our Table 1 run (`../EnergyEfficiency_n765_15seeds/`) | 765 only | 15 of 15 | **0 of 15** | 765 rows: **−32.2 %** |

Mean change by size in this folder, equal to the authors' to every digit shown: 153 rows −25.1 %, 306 −28.1 %, 459 −43.0 %, 612 −40.7 %, 765 −28.3 %.

The 15 seeds, the splits and the plain error are the same in both Mac runs. Only the CRDA error differs.

## What this means, and what it does not

- **The gap between our Mac and the paper for this result came from how we ran it.** Run inside the authors' size list, the same Mac gives their numbers exactly.
- **We do not know why.** We did not look for the mechanism. One untested idea is that something carries over from the smaller sizes when they run first in the same process.
- **Anik's other Mac runs are not affected by this check.** Anik's other three Mac runs (Wind, House Price, Wine Quality) use the smallest size, which comes first in the authors' list, so the two ways of running are the same for them. This is a reading of the sizes, not something we tested.
- **Not tested:** XGBoost; the Windows runs (they also ran 765 alone, and their small differences from the paper are still unexplained); Concrete Strength at 1005 rows; any other dataset.
- **Not repeated:** this is one run of the full list on one machine.
