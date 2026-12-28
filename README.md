# Website Carbon Estimator — local transfer comparison

Illustrative browser-local CO₂ estimate based on entered transfer per view and monthly views. Uses fixed scenario factors: 1,024 MB/GB, 0.442 kWh/GB, 442 g CO₂/kWh. Grams per view = MB / 1024 × 0.442 × 442; monthly kg = unrounded grams × views / 1000. Four significant digits for display. Halving transfer at unchanged traffic halves the estimate; doubling traffic cancels that monthly reduction. Zero views means zero modeled monthly transfer, not zero website emissions. This is not measured hosting emissions, a full footprint, provider ranking or hosting recommendation. No data is transferred or stored.

## Native transfer estimators and separate electricity-grid examples

- English: https://ziontechgroup.com/website-carbon-estimator/ · https://ziontechgroup.com/green-cloud-picker/#brazil-sin-example
- Português (Brasil): https://ziontechgroup.com/website-carbon-estimator/pt/ · https://ziontechgroup.com/green-cloud-picker/index-pt-br.html#brazil-sin-example
- Español: https://ziontechgroup.com/website-carbon-estimator/es/ · https://ziontechgroup.com/green-cloud-picker/index-es.html#brazil-sin-example
- Français: https://ziontechgroup.com/website-carbon-estimator/fr/ · https://ziontechgroup.com/green-cloud-picker/index-fr.html#brazil-sin-example
- Deutsch: https://ziontechgroup.com/website-carbon-estimator/de/ · https://ziontechgroup.com/green-cloud-picker/index-de.html#brazil-sin-example

The separate facility/grid guide uses its own illustrative reference; do not add estimates or use as actual hosting factor.

## Offline regression

`node --test tests/carbon-contract.cjs`

- Zion Tech Group: https://ziontechgroup.com/
