# Results rebuilt from the raw files

Made by `results/scripts/analyse.py`. Do not edit by hand. Change = mean over 15 seeds of the per-seed % change in test error; negative is better.

## Hypotheses over the 30 new cells

|  | Hypothesis | Neural network | XGBoost | All | All, after Holm |
|---|---|---|---|---|---|
| H1 | CRDA lower than one plain model | 14 of 15 | 13 of 15 | 27 of 30 | 22 |
| H2 | Within 5 points of the paper | 15 of 15 | 14 of 15 | 29 of 30 | not a test |
| H3a | 10 plain models lower than one | 12 of 15 | 12 of 15 | 24 of 30 | 17 |
| H3b | CRDA lower than 10 plain models | 11 of 15 | 0 of 15 | 11 of 30 | 7 |

## Every new cell

| Dataset | Rows | Model | Run by | Ours | Paper | H1 p | 10 plain vs 1 | H3a p | CRDA vs 10 plain | H3b p | H1 | H2 | H3a | H3b |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 227_cpu_small | 1638 | Neural network | Atul | −20.9% | −20.2% | 0.00003 | −15.8% | 0.00003 | −5.9% | 0.00269 | yes | yes | yes | yes |
| 227_cpu_small | 1638 | XGBoost | Atul | −7.0% | −7.0% | 0.02063 | −7.5% | 0.00214 | +0.9% | 0.73776 | yes | yes | yes | no |
| 294_satellite_image | 1287 | Neural network | Atul | −17.5% | −18.4% | 0.00031 | −15.2% | 0.00003 | −3.0% | 0.06027 | yes | yes | yes | no |
| 294_satellite_image | 1287 | XGBoost | Atul | −4.5% | −4.5% | 0.00336 | −4.7% | 0.00418 | +0.2% | 0.66061 | yes | yes | yes | no |
| 503_wind | 1314 | Neural network | Anik | −7.2% | −7.2% | 0.00021 | −10.7% | 0.00003 | +4.1% | 0.99377 | yes | yes | yes | no |
| 503_wind | 1314 | XGBoost | Anik | −2.8% | −2.8% | 0.00336 | −3.3% | 0.00031 | +0.5% | 0.90619 | yes | yes | yes | no |
| 623_fri_c4_1000_10 | 200 | Neural network | Atul | −28.8% | −28.8% | 0.00015 | −11.9% | 0.08441 | −17.2% | 0.00269 | yes | yes | no | yes |
| 623_fri_c4_1000_10 | 200 | XGBoost | Atul | −12.0% | −12.0% | 0.00336 | −16.8% | 0.00021 | +7.5% | 0.87381 | yes | yes | yes | no |
| ConcreteCompressiveStrength | 201 | Neural network | Samim | −18.4% | −17.8% | 0.00269 | +11.9% | 0.77286 | −26.1% | 0.00003 | yes | yes | no | yes |
| ConcreteCompressiveStrength | 201 | XGBoost | Samim | −7.8% | −8.0% | 0.01508 | −12.3% | 0.00015 | +5.3% | 0.94650 | yes | yes | yes | no |
| ConcreteCompressiveStrength | 402 | Neural network | Samim | −18.1% | −19.8% | 0.00009 | −7.8% | 0.03650 | −9.5% | 0.00058 | yes | yes | yes | yes |
| ConcreteCompressiveStrength | 402 | XGBoost | Samim | −11.7% | −8.4% | 0.00101 | −14.0% | 0.00043 | +2.8% | 0.98233 | yes | yes | yes | no |
| ConcreteCompressiveStrength | 603 | Neural network | Samim | −17.6% | −17.6% | 0.00015 | −10.4% | 0.01077 | −7.4% | 0.00015 | yes | yes | yes | yes |
| ConcreteCompressiveStrength | 603 | XGBoost | Samim | −9.8% | −9.7% | 0.00021 | −10.4% | 0.00009 | +0.8% | 0.70026 | yes | yes | yes | no |
| ConcreteCompressiveStrength | 804 | Neural network | Samim | −24.0% | −24.8% | 0.00003 | −19.3% | 0.00015 | −5.9% | 0.00513 | yes | yes | yes | yes |
| ConcreteCompressiveStrength | 804 | XGBoost | Samim | −13.8% | −15.7% | 0.00009 | −16.5% | 0.00003 | +3.1% | 0.94650 | yes | yes | yes | no |
| EnergyEfficiency | 153 | Neural network | Alvi | −22.9% | −25.1% | 0.01279 | −19.1% | 0.01077 | −6.3% | 0.13843 | yes | yes | yes | no |
| EnergyEfficiency | 153 | XGBoost | Alvi | −3.2% | −13.3% | 0.16513 | −8.6% | 0.05350 | +6.9% | 0.90619 | no | no | no | no |
| EnergyEfficiency | 306 | Neural network | Alvi | −26.5% | −28.1% | 0.00006 | −9.7% | 0.01767 | −17.9% | 0.00076 | yes | yes | yes | yes |
| EnergyEfficiency | 306 | XGBoost | Alvi | −10.7% | −12.2% | 0.01508 | −8.5% | 0.03186 | −2.0% | 0.29974 | yes | yes | yes | no |
| EnergyEfficiency | 459 | Neural network | Alvi | −44.0% | −43.0% | 0.00003 | −15.1% | 0.01077 | −31.8% | 0.00015 | yes | yes | yes | yes |
| EnergyEfficiency | 459 | XGBoost | Alvi | −12.4% | −10.5% | 0.02063 | −8.5% | 0.05350 | −3.8% | 0.16513 | yes | yes | no | no |
| EnergyEfficiency | 612 | Neural network | Alvi | −36.0% | −40.7% | 0.00003 | −6.8% | 0.10388 | −30.5% | 0.00009 | yes | yes | no | yes |
| EnergyEfficiency | 612 | XGBoost | Alvi | −21.0% | −19.3% | 0.00006 | −16.4% | 0.00269 | −4.0% | 0.16513 | yes | yes | yes | no |
| HousePrice | 200 | Neural network | Anik | −40.6% | −40.6% | 0.00003 | −25.7% | 0.00076 | −12.4% | 0.02768 | yes | yes | yes | yes |
| HousePrice | 200 | XGBoost | Anik | −14.2% | −14.2% | 0.00168 | −22.4% | 0.00003 | +11.0% | 0.99869 | yes | yes | yes | no |
| ParkinsonsTelemonitoring | 1175 | Neural network | Atul | −34.9% | −36.2% | 0.00003 | −22.3% | 0.00003 | −15.5% | 0.00015 | yes | yes | yes | yes |
| ParkinsonsTelemonitoring | 1175 | XGBoost | Atul | −8.4% | −8.4% | 0.00418 | −14.0% | 0.00003 | +6.6% | 0.99786 | yes | yes | yes | no |
| WineQuality | 1063 | Neural network | Anik | −0.3% | −0.3% | 0.28070 | −9.4% | 0.00015 | +9.8% | 1.00000 | no | yes | yes | no |
| WineQuality | 1063 | XGBoost | Anik | +0.3% | +0.3% | 0.64014 | −0.2% | 0.33939 | +0.5% | 0.78940 | no | yes | no | no |

## Same numbers as the authors? (new cells)

| Laptop | CRDA errors equal on all 15 seeds | Plain equal: neural network | Plain equal: XGBoost |
|---|---|---|---|
| Mac | 11 of 14 | 7 of 7 | 7 of 7 |
| Windows | 0 of 16 | 8 of 8 | 0 of 8 |

## Runs made before the hypotheses (not counted above)

The p-value here is two-sided, as reported in Week 9.

| Dataset | Rows | Model | Run by | Ours | Paper | Seeds improved | 10 plain vs 1 | CRDA vs 10 plain | p (two-sided) |
|---|---|---|---|---|---|---|---|---|---|
| ConcreteCompressiveStrength | 1005 | Neural network | Samim | −24.2% | −26.9% | 15 of 15 | −16.7% | −8.7% | 0.0015 |
| ConcreteCompressiveStrength | 1005 | XGBoost | Samim | −14.6% | −12.2% | 15 of 15 | −14.4% | +0.0% | 0.93 |
| EnergyEfficiency | 765 | Neural network | Alvi | −28.7% | −28.3% | 13 of 15 | +0.1% | −28.2% | 0.00012 |
| EnergyEfficiency | 765 | Neural network | Anik | −32.2% | −28.3% | 14 of 15 | +0.1% | −29.7% | 0.00012 |
| EnergyEfficiency | 765 | XGBoost | Alvi | −21.7% | −21.0% | 13 of 15 | −15.3% | −7.9% | 0.0067 |
| EnergyEfficiency | 765 | XGBoost | Anik | −18.2% | −21.0% | 12 of 15 | −12.9% | −6.1% | 0.064 |

## Safety check left on (Samim, Energy Efficiency, 765 rows)

| Model | Seeds the code kept | Change over kept seeds |
|---|---|---|
| Neural network | 13 of 15 | −31.6% |
| XGBoost | 11 of 15 | −19.8% |
