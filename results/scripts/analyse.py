"""Rebuild every result table from the raw files in results/. No model is trained.

  python results/scripts/analyse.py            writes results/analysis/summary.md and cells.csv
  python results/scripts/analyse.py --check    fails if those files differ from what the raw files give

Needs Python 3.11+, numpy and scipy. Paper values (the authors' saved results, MIT licence) are read
from crda-final-deck/data/paper.json. Definitions: results/hypotheses.md.
"""
import csv
import io
import json
import sys
from pathlib import Path

import numpy as np
from scipy.stats import wilcoxon

RESULTS = Path(__file__).resolve().parents[1]
PAPER = json.loads((RESULTS.parent / "crda-final-deck" / "data" / "paper.json").read_text(encoding="utf-8"))["cells"]
OUT = RESULTS / "analysis"
EE, CS = "EnergyEfficiency", "ConcreteCompressiveStrength"
FOLDERS = {"Alvi": "alvi-windows-ryzen7", "Anik": "anik-mac-m2", "Atul": "atul-mac-m5-pro", "Samim": "samim-windows-i7-13620h"}
NEW = {
    "Alvi": [(EE, 153), (EE, 306), (EE, 459), (EE, 612)],
    "Samim": [(CS, 201), (CS, 402), (CS, 603), (CS, 804)],
    "Anik": [("HousePrice", 200), ("503_wind", 1314), ("WineQuality", 1063)],
    "Atul": [("623_fri_c4_1000_10", 200), ("294_satellite_image", 1287), ("227_cpu_small", 1638),
             ("ParkinsonsTelemonitoring", 1175)],
}
KNOWN = {"Alvi": [(EE, 765)], "Anik": [(EE, 765)], "Samim": [(CS, 1005)]}
MODELS = ("mlp", "xgboost")
LABEL = {"mlp": "Neural network", "xgboost": "XGBoost"}


def read(path):
    with open(path, newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))


def column(rows, name):
    return np.array([float(r[name]) for r in rows])


def interim(run_dir, model, dataset, rows):
    runs = sorted(run_dir.glob(f"{model}_*"))
    if len(runs) != 1:
        sys.exit(f"{run_dir}: expected one {model} run, found {len(runs)}")
    return read(runs[0] / "interim_results" / f"{dataset}_sample_{rows}_interim_results.csv")


def change(a, b):
    """Mean over seeds of the percentage change from errors a to errors b (negative: b is better)."""
    return float(np.mean(100 * (b - a) / a))


def p_less(a, b):
    """One-sided paired Wilcoxon p-value for 'a is lower than b'."""
    return float(wilcoxon(a - b, alternative="less").pvalue)


def cell(who, dataset, rows, model, status):
    base = RESULTS / FOLDERS[who]
    run = interim(base / f"{dataset}_n{rows}_15seeds", model, dataset, rows)
    ten = read(base / f"{dataset}_n{rows}_plain_10model" / f"{model}.csv")
    paper = PAPER[f"{dataset}|{rows}|{model}"]
    seeds = [int(r["seed"]) for r in run]
    if seeds != [s[0] for s in paper["seeds"]] or [int(r["seed"]) for r in ten] != seeds:
        sys.exit(f"{who} {dataset} {rows} {model}: seeds differ from the paper's or between files")
    plain, crda, plain10 = column(run, "mse"), column(run, "aug_mse"), column(ten, "plain_10model_mse")
    if not (np.allclose(column(ten, "plain_single_mse"), plain, rtol=1e-9, atol=0)
            and np.allclose(column(ten, "crda_10model_mse"), crda, rtol=1e-12, atol=0)):
        sys.exit(f"{who} {dataset} {rows} {model}: 10-model file does not match the run")
    ref_plain = np.array([s[1] for s in paper["seeds"]])
    ref_crda = np.array([s[2] for s in paper["seeds"]])
    c = dict(
        status=status, who=who, platform="Mac" if "mac" in FOLDERS[who] else "Windows",
        dataset=dataset, rows=rows, model=model,
        change=change(plain, crda), paper_change=paper["change"],
        change_of_mean_errors=float(100 * (crda.mean() / plain.mean() - 1)),
        seeds_improved=int(np.sum(crda < plain)),
        p_crda_below_plain=p_less(crda, plain),
        plain10_vs_plain=change(plain, plain10), p_plain10_below_plain=p_less(plain10, plain),
        crda_vs_plain10=change(plain10, crda), p_crda_below_plain10=p_less(crda, plain10),
        p_two_sided_crda_vs_plain10=float(wilcoxon(crda - plain10).pvalue),
        seeds_plain_equal_to_authors=int(np.sum(np.isclose(plain, ref_plain, rtol=1e-9, atol=0))),
        seeds_crda_equal_to_authors=int(np.sum(np.isclose(crda, ref_crda, rtol=1e-9, atol=0))),
    )
    c["H1"] = c["change"] < 0 and c["p_crda_below_plain"] < 0.05
    c["H2"] = abs(c["change"] - c["paper_change"]) <= 5
    c["H3a"] = c["p_plain10_below_plain"] < 0.05
    c["H3b"] = c["p_crda_below_plain10"] < 0.05
    return c


def holm(ps, alpha=0.05):
    passed = np.zeros(len(ps), bool)
    for rank, i in enumerate(np.argsort(ps, kind="stable")):
        if ps[i] >= alpha / (len(ps) - rank):
            break
        passed[i] = True
    return passed


def table(head, rows):
    lines = ["| " + " | ".join(head) + " |", "|" + "---|" * len(head)]
    lines += ["| " + " | ".join(str(v) for v in r) + " |" for r in rows]
    return "\n".join(lines)


pct = lambda v: f"{v:+.1f}%".replace("-", "−")
p = lambda v: f"{v:.5f}"
yn = lambda v: "yes" if v else "no"


def summary(new, known):
    out = ["# Results rebuilt from the raw files", "",
           "Made by `results/scripts/analyse.py`. Do not edit by hand. Change = mean over 15 seeds of the "
           "per-seed % change in test error; negative is better.", "",
           f"## Hypotheses over the {len(new)} new cells", ""]
    rows = []
    for h, name, key in (("H1", "CRDA lower than one plain model", "p_crda_below_plain"),
                         ("H2", "Within 5 points of the paper", None),
                         ("H3a", "10 plain models lower than one", "p_plain10_below_plain"),
                         ("H3b", "CRDA lower than 10 plain models", "p_crda_below_plain10")):
        row = [h, name]
        row += [f"{sum(c[h] for c in new if c['model'] == m)} of {sum(c['model'] == m for c in new)}" for m in MODELS]
        row.append(f"{sum(c[h] for c in new)} of {len(new)}")
        if key:
            ok = holm([c[key] for c in new])
            row.append(sum(bool(o) and (h != "H1" or c["change"] < 0) for o, c in zip(ok, new)))
        else:
            row.append("not a test")
        rows.append(row)
    out += [table(["", "Hypothesis", "Neural network", "XGBoost", "All", "All, after Holm"], rows), "",
            "## Every new cell", "",
            table(["Dataset", "Rows", "Model", "Run by", "Ours", "Paper", "H1 p", "10 plain vs 1", "H3a p",
                   "CRDA vs 10 plain", "H3b p", "H1", "H2", "H3a", "H3b"],
                  [[c["dataset"], c["rows"], LABEL[c["model"]], c["who"], pct(c["change"]), pct(c["paper_change"]),
                    p(c["p_crda_below_plain"]), pct(c["plain10_vs_plain"]), p(c["p_plain10_below_plain"]),
                    pct(c["crda_vs_plain10"]), p(c["p_crda_below_plain10"]),
                    yn(c["H1"]), yn(c["H2"]), yn(c["H3a"]), yn(c["H3b"])] for c in new]), "",
            "## Same numbers as the authors? (new cells)", ""]
    rows = []
    for plat in ("Mac", "Windows"):
        s = [c for c in new if c["platform"] == plat]
        row = [plat, f"{sum(c['seeds_crda_equal_to_authors'] == 15 for c in s)} of {len(s)}"]
        for m in MODELS:
            sm = [c for c in s if c["model"] == m]
            row.append(f"{sum(c['seeds_plain_equal_to_authors'] == 15 for c in sm)} of {len(sm)}")
        rows.append(row)
    out += [table(["Laptop", "CRDA errors equal on all 15 seeds", "Plain equal: neural network", "Plain equal: XGBoost"], rows), "",
            "## Runs made before the hypotheses (not counted above)", "",
            "The p-value here is two-sided, as reported in Week 9.", "",
            table(["Dataset", "Rows", "Model", "Run by", "Ours", "Paper", "Seeds improved", "10 plain vs 1",
                   "CRDA vs 10 plain", "p (two-sided)"],
                  [[c["dataset"], c["rows"], LABEL[c["model"]], c["who"], pct(c["change"]), pct(c["paper_change"]),
                    f"{c['seeds_improved']} of 15", pct(c["plain10_vs_plain"]), pct(c["crda_vs_plain10"]),
                    f"{c['p_two_sided_crda_vs_plain10']:.2g}"] for c in known]), "",
            "## Safety check left on (Samim, Energy Efficiency, 765 rows)", ""]
    rows = []
    for m in MODELS:
        kept = interim(RESULTS / FOLDERS["Samim"] / f"{EE}_n765_15seeds_with_filter", m, EE, 765)
        rows.append([LABEL[m], f"{len(kept)} of 15", pct(change(column(kept, 'mse'), column(kept, 'aug_mse')))])
    out += [table(["Model", "Seeds the code kept", "Change over kept seeds"], rows), ""]
    return "\n".join(out)


def main():
    new = [cell(w, d, n, m, "new") for w, cells in NEW.items() for d, n in cells for m in MODELS]
    new.sort(key=lambda c: (c["dataset"], c["rows"], c["model"]))
    known = [cell(w, d, n, m, "known") for w, cells in KNOWN.items() for d, n in cells for m in MODELS]
    known.sort(key=lambda c: (c["dataset"], c["rows"], c["model"], c["who"]))
    buf = io.StringIO()
    writer = csv.DictWriter(buf, fieldnames=list(new[0]), lineterminator="\n")
    writer.writeheader()
    for c in new + known:
        writer.writerow({k: f"{v:.10g}" if isinstance(v, float) else v for k, v in c.items()})
    files = {"summary.md": summary(new, known), "cells.csv": buf.getvalue()}
    if "--check" in sys.argv:
        stale = [n for n, text in files.items()
                 if not (OUT / n).exists() or (OUT / n).read_text(encoding="utf-8").replace("\r\n", "\n") != text]
        print("Tables match the raw files." if not stale else f"Out of date or different: {', '.join(stale)}")
        sys.exit(1 if stale else 0)
    OUT.mkdir(exist_ok=True)
    for name, text in files.items():
        (OUT / name).write_text(text, encoding="utf-8", newline="\n")
    print(f"Wrote {len(new)} new and {len(known)} earlier results to {OUT}")


if __name__ == "__main__":
    main()
