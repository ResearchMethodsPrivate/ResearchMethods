# Licences of the nine datasets

Checked on 4 December 2026. Each licence below was read on the page in the "Read at" column. The AI assistance used to find and read the pages is described in the AI Accountability Statement. Re-open the links before relying on this: pages change.

We do **not** redistribute any of the data (the authors' repository ships prepared copies in `data/`), so these licences matter for how we cite and describe the data.

| # | Dataset (file in the authors' `data/`) | Original source | Licence as stated | Read at |
|---|---|---|---|---|
| 1 | Energy Efficiency (`EnergyEfficiency.csv`, 768 rows) | UCI. Tsanas and Xifara 2012, DOI 10.24432/C51307 | **CC BY 4.0** | [UCI](https://archive.ics.uci.edu/dataset/242/energy+efficiency) |
| 2 | Concrete Strength (`ConcreteCompressiveStrength.csv`, 1005 rows) | UCI. Yeh 1998, DOI 10.24432/C5PK67 | **CC BY 4.0** | [UCI](https://archive.ics.uci.edu/dataset/165/concrete+compressive+strength) |
| 3 | Parkinson's Monitoring (`ParkinsonsTelemonitoring.csv`, 5875 rows) | UCI. Tsanas and Little 2009, DOI 10.24432/C5ZS3N | **CC BY 4.0** | [UCI](https://archive.ics.uci.edu/dataset/189/parkinsons+telemonitoring) |
| 4 | Wine Quality (`WineQuality.csv`, 5318 rows) | UCI. Cortez et al. 2009, DOI 10.24432/C56S3T | **CC BY 4.0** | [UCI](https://archive.ics.uci.edu/dataset/186/wine+quality) |
| 5 | Satellite Image (`294_satellite_image.csv`, 6435 rows) | UCI Statlog (Landsat Satellite), Srinivasan, DOI 10.24432/C55887, reached through PMLB | **CC BY 4.0** on the UCI page. The OpenML copy says only "Public" | [UCI](https://archive.ics.uci.edu/dataset/146/statlog+landsat+satellite), [OpenML 294](https://www.openml.org/api/v1/json/data/294) |
| 6 | Wind (`503_wind.csv`, 6574 rows) | StatLib (CMU). Haslett and Raftery 1989. Reached through PMLB | No named licence. StatLib says "Permission granted for unlimited distribution." | [StatLib](https://lib.stat.cmu.edu/datasets/wind.desc) |
| 7 | CPU Performance (`227_cpu_small.csv`, 8192 rows) | Delve (University of Toronto), comp-activ database, contributed by Michael Revow. Reached through PMLB | No dataset licence found. Delve's copyright notice allows use "for non-commercial purposes only", but is worded for "this software and its documentation". OpenML says "Public" | [Delve notice](https://www.cs.toronto.edu/~delve/copyright.html), [Delve page](https://www.cs.toronto.edu/~delve/data/comp-activ/desc.html), [OpenML 227](https://www.openml.org/api/v1/json/data/227) |
| 8 | Synthetic Regression (`623_fri_c4_1000_10.csv`, 1000 rows) | Generated from the Friedman (1999) function. Data file from OpenML 623, via PMLB | None. OpenML says "Public" and records no author or source | [OpenML 623](https://www.openml.org/api/v1/json/data/623) |
| 9 | House Price (`HousePrice.csv`, 1000 rows, 7 features) | Kaggle. See "House Price source" below | "Other (specified in description)", and the description gives no terms | [Kaggle](https://www.kaggle.com/datasets/prokshitha/home-value-insights) |

## Caveats

**House Price source.** The CRDA paper (Appendix C, Table 3, and its reference list) names Montoya and DataCanary, "House Prices - Advanced Regression Techniques", a Kaggle competition. The authors' file does not look like that data. It has 1000 rows and 8 columns (`Square_Footage, Num_Bedrooms, Num_Bathrooms, Year_Built, Lot_Size, Garage_Size, Neighborhood_Quality, House_Price`), and `Year_Built` runs from 1950 to 2022. Its columns and row count match Kaggle's "House Price Regression Dataset" by Prokshitha exactly. We could not download that Kaggle file, so the match is by column names and row count, not by values. The deck's reference keeps the paper's citation and says this. Ask the authors if the exact source matters.

**Wind is not from UCI.** The authors' README and paper list UCI as the source. The data are StatLib's `wind` file.

**PMLB's licence does not cover the data.** PMLB's [LICENSE](https://raw.githubusercontent.com/EpistasisLab/pmlb/master/LICENSE) is the MIT text for "the Software". PMLB's `metadata.yaml` for all four of our PMLB datasets (227, 294, 503, 623) says `source: None yet`, so PMLB records no upstream source or terms for them. See [503_wind](https://raw.githubusercontent.com/EpistasisLab/pmlb/master/datasets/503_wind/metadata.yaml) as an example.

**CC BY 4.0** asks for credit and for changes to be indicated. The authors' copies are preprocessed (for example Concrete 1030 to 1005 rows, Wine Quality 6497 to 5318 rows), so describe them as the CRDA authors' adapted copies.

**Not checked:** the original Delve and Torgo terms beyond the notice above (Torgo's page timed out), the Kaggle "Data Card" provenance section, and the terms of the Kaggle competition named by the paper.

This is a record of what public pages say, not legal advice.
