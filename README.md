# Does CRDA hold up? A reproduction study

ECS7029P Research Methods, Assessment 2. Group **Fantastic Four**: Anik, Alvi, Samim, Atul.

We reproduce *Counterfactual Residual Data Augmentation for Regression* (Mohebbi, Schulte, Li and Poupart, ICML 2026) using the [authors' code](https://github.com/mhmohebbi/CRDA) at commit `811e82ef29f34488384bffaa2fccf7775810345e`, unchanged. Their code is not copied into this repository.

**Research question:** do the authors' improvements hold up when we re-run their own code, and where do they not?

**Results:** [`results/analysis/summary.md`](results/analysis/summary.md), built from the raw files by one script (section 1).

## What is here

| Path | Contents |
|---|---|
| `results/<name>-<laptop>/` | Unedited output of every run: per-seed errors, tuned settings, logs, library versions |
| `results/<name>-<laptop>/<dataset>_n<rows>_15seeds/` | One result: 15 seeds of the paper's Table 1 settings, both models |
| `results/<name>-<laptop>/<dataset>_n<rows>_plain_10model/` | Our extension: the plain model scored as an average of 10 models |
| `results/analysis/` | Tables rebuilt from the files above |
| `results/scripts/` | `run_table1.py`, `run_plain_ensemble.py`, `run_week12.py`, `analyse.py` |
| [`results/hypotheses.md`](results/hypotheses.md) | Hypotheses and analysis plan, written before the 30 new results |
| [`results/atul/problem_log.md`](results/atul/problem_log.md) | Problems and weaknesses we found, with evidence |
| `crda-final-deck/` | Final presentation (`docs/` has the PDF and speaker notes) |
| `crda-week5-deck/`, `crda-week9-deck/` | Interim presentations |

On Windows, clone with `git -c core.longpaths=true clone ...` because some result paths are long.

## 1. Rebuild the tables (a few minutes, no training)

Needs Python 3.11; [`uv`](https://docs.astral.sh/uv/) will fetch it. Run from the root of this repository.

```bash
uv venv --python 3.11 .venv
uv pip install --python .venv/Scripts/python.exe numpy==2.2.6 scipy==1.15.3
.venv/Scripts/python.exe results/scripts/analyse.py --check
```

On Mac or Linux, write `.venv/bin/python` in place of `.venv/Scripts/python.exe`. On macOS 27, install `scipy==1.16.0`.

Expected: `Tables match the raw files.` Without `--check`, the script writes the tables again. It stops with a message if seeds or files do not agree with each other.

## 2. Re-run the experiments

You need Python 3.11 (through `uv`), [Graphviz](https://graphviz.org/download/) (`dot -V` must work) and the libraries in [`requirements.txt`](requirements.txt).

### Setup

Run these from the folder that **contains** this repository (named `ResearchMethods` here). Commands are for Windows; on Mac or Linux use `.venv/bin/python` in place of `.venv/Scripts/python.exe`.

```bash
git -c core.longpaths=true clone https://github.com/mhmohebbi/CRDA.git
git -C CRDA checkout 811e82ef29f34488384bffaa2fccf7775810345e
uv venv --python 3.11 CRDA/.venv
uv pip install --python CRDA/.venv/Scripts/python.exe -r ResearchMethods/requirements.txt
```

### Quick check (about 5 minutes)

One seed of one result, both models and both steps. Output goes to `CRDA/ours/_test_results/` and touches nothing here.

```bash
CRDA/.venv/Scripts/python.exe ResearchMethods/results/scripts/run_week12.py alvi --crda CRDA --test
```

Expected last line: `All parts finished.`

### One full result

Run from `CRDA/demo`. The arguments are model (`mlp` or `xgboost`), number of seeds, dataset file name and number of rows. Every dataset and size we used is listed in [`results/hypotheses.md`](results/hypotheses.md).

```bash
cd CRDA/demo
../.venv/Scripts/python.exe ../../ResearchMethods/results/scripts/run_table1.py mlp 15 EnergyEfficiency 765
```

The run ends with the path of its `results.csv`, inside `CRDA/ours/EnergyEfficiency/mlp_<time>/`. Then run the 10-model step, giving it that run's per-seed file:

```bash
../.venv/Scripts/python.exe ../../ResearchMethods/results/scripts/run_plain_ensemble.py mlp EnergyEfficiency 765 \
  ../ours/EnergyEfficiency/mlp_<time>/interim_results/EnergyEfficiency_sample_765_interim_results.csv \
  ../ours/plain_10model/mlp.csv
```

(In PowerShell, put that command on one line without the `\`.) Add `--no-ignore-filter` to `run_table1.py` to leave the authors' safety check on.

Compare your per-seed file with the one in the matching `results/` folder here.

> `run_week12.py <name>` without `--test` is how we shared the work. In a clone that already holds our results it would add to our folders, so use the commands above to re-run.

### What to expect

- **Time:** about 2 to 23 minutes per model for each result on our laptops; about 6 hours for all our main runs.
- **Plain neural network:** the same errors as the authors, to every digit, on all our laptops.
- **Apple-silicon Macs:** CRDA errors are often identical to the authors' saved values. One exception we know of: Energy Efficiency with the neural network, run for 765 rows alone, gave different CRDA errors; run inside the authors' full size list, it matched exactly (see [`results/anik-mac-m2/EnergyEfficiency_diag_all_sizes/README.md`](results/anik-mac-m2/EnergyEfficiency_diag_all_sizes/README.md)).
- **Windows:** close but not identical, and plain XGBoost differs a little. We do not know why.

### Known problems

| Problem | Fix |
|---|---|
| macOS 27: a `scipy` import error | Install `scipy==1.16.0` |
| Mac: `libxgboost.dylib` cannot load `libomp` | Install `libomp`, or point `DYLD_FALLBACK_LIBRARY_PATH` at the copy in `sklearn/.dylibs` (`run_week12.py` does this) |
| Windows: the clone is missing `src/` | Use `core.longpaths=true` |
| `Config has already been run` | Move or delete that earlier folder in `CRDA/ours/` |

### Machines we used

| Who | Laptop | System | Python | Graphviz |
|---|---|---|---|---|
| Alvi | Ryzen 7 5800H | Windows 11 | 3.11.15 | 14.1.1 |
| Anik | Apple M2 | macOS 14.6.1 | 3.11.5 | 14.1.2 |
| Atul | Apple M5 Pro | macOS 27.0.1 | 3.11.17 | 16.1.0 |
| Samim | Intel i7-13620H | Windows 11 | 3.11.18 | 12.2.1 |

All runs used the processor only.

## 3. Rebuild the final slides

Needs Node 20 or newer.

```bash
cd crda-final-deck
npm ci
npm run collect
npm test
npm run dev
```

To export the PDF, install a browser once with `npx playwright-core install chromium`, then run `npm run build` and `npm run pdf`.

## Data and licences

- The nine datasets are **not** stored here. The authors' repository ships prepared copies in `data/`; their original sources are in the slides' reference list.
- We checked the licence of each dataset on 4 December 2026: five are CC BY 4.0 (UCI), Wind may be freely distributed (StatLib), and CPU, Synthetic and House Price state no clear licence. Sources and caveats are in [`results/dataset_licences.md`](results/dataset_licences.md).
- The authors' code is MIT licensed. `requirements.txt` and `crda-final-deck/data/paper.json` are taken from their repository and say so.

## AI assistance

AI tools helped to write code, slides, notes and this guide. The details are in the AI Accountability Statement submitted with the coursework.
