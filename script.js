// Reset inputs completely to blank for fresh patient entry
function applyCleanPreset(lineType) {
    document.getElementById('patientWeight').value = '';
    document.getElementById('postnatalAge').value = '';
    document.getElementById('gestationalAge').value = '';
    
    // Reset electrolyte & additive inputs to clean defaults
    document.getElementById('sodiumInput').value = '';
    document.getElementById('potassiumInput').value = '';
    document.getElementById('calciumInput').value = '';
    document.getElementById('phosphateInput').value = '';
    document.getElementById('magnesiumInput').value = '';
    document.getElementById('zincInput').value = '';
    document.getElementById('seleniumInput').value = '';
    document.getElementById('carnitineInput').value = '';

    document.getElementById('lineTypeRoute').value = lineType;
    
    calculateTPN();
}

// Comprehensive Dynamic Calculation Engine
function calculateTPN() {
    const weight = parseFloat(document.getElementById('patientWeight').value) || 0;
    const targetTFI = parseFloat(document.getElementById('targetTFI').value) || 0;
    const aminoAcids = parseFloat(document.getElementById('aminoAcids').value) || 0;
    const lipidGrams = parseFloat(document.getElementById('lipids').value) || 0;
    const gir = parseFloat(document.getElementById('girInput').value) || 0;
    const sodium = parseFloat(document.getElementById('sodiumInput').value) || 0;
    const potassium = parseFloat(document.getElementById('potassiumInput').value) || 0;
    const lineType = document.getElementById('lineTypeRoute').value;

    const alertBox = document.getElementById('alertSafety');

    if (weight <= 0) {
        document.getElementById('outTotalFluid').innerText = '0.0 mL/day';
        document.getElementById('outAqueousFluid').innerText = '0.0 mL/day';
        document.getElementById('outLipidFluid').innerText = '0.0 mL/day';
        document.getElementById('outAqueousRate').innerText = '0.0 mL/hr';
        document.getElementById('outLipidRate').innerText = '0.0 mL/hr';
        document.getElementById('outDextroseConc').innerText = '0.0 %';
        document.getElementById('outNonProteinCal').innerText = '0.0 kcal/kg/d';
        document.getElementById('outTotalCal').innerText = '0.0 kcal/kg/d';
        document.getElementById('outCalNitrogenRatio').innerText = '0:1';
        document.getElementById('outOsmolarity').innerText = '0 mOsm/L';
        alertBox.style.display = 'none';
        return;
    }

    // 1. Total daily fluid requirement (mL)
    const totalDailyFluid = weight * targetTFI;

    // 2. Lipid fluid volume (20% SmoothLipid / Intralipid = 5 mL/g)
    const lipidVolume = weight * lipidGrams * 5;

    // 3. Aqueous TPN fluid volume (strictly non-lipid)
    const aqueousVolume = Math.max(0, totalDailyFluid - lipidVolume);

    // 4. Dextrose concentration (%) derived from GIR and Aqueous volume
    let dextroseConc = 0;
    if (aqueousVolume > 0) {
        dextroseConc = (gir * weight * 1440) / (aqueousVolume * 10);
    }

    // 5. Hourly infusion rates
    const aqueousRate = aqueousVolume / 24;
    const lipidRate = lipidVolume / 24;

    // 6. Caloric Intake Calculations
    const dextroseGrams = (gir * weight * 1440) / 1000;
    const dextroseCal = (dextroseGrams * 3.4) / weight;
    const lipidCal = lipidGrams * 10;
    const aminoCal = aminoAcids * 4.0;

    const nonProteinCal = dextroseCal + lipidCal;
    const totalCal = nonProteinCal + aminoCal;

    // Calorie-to-Nitrogen ratio
    const nitrogenGrams = (aminoAcids * weight) * 0.16;
    const nonProteinCalTotal = nonProteinCal * weight;
    const calNitrogenRatio = nitrogenGrams > 0 ? (nonProteinCalTotal / nitrogenGrams).toFixed(0) : 0;

    // 7. Estimated Osmolarity calculation for Aqueous TPN (mOsm/L)
    let osmolarity = 0;
    if (aqueousVolume > 0) {
        const aaGramsPerL = (aminoAcids * weight) / (aqueousVolume / 1000);
        const totalCationsMeqL = ((sodium + potassium) * weight) / (aqueousVolume / 1000);
        osmolarity = (dextroseConc * 50) + (aaGramsPerL * 8) + (totalCationsMeqL * 2);
    }

    // Render Outputs
    document.getElementById('outTotalFluid').innerText = totalDailyFluid.toFixed(1) + ' mL/day';
    document.getElementById('outAqueousFluid').innerText = aqueousVolume.toFixed(1) + ' mL/day';
    document.getElementById('outLipidFluid').innerText = lipidVolume.toFixed(1) + ' mL/day';
    document.getElementById('outAqueousRate').innerText = aqueousRate.toFixed(2) + ' mL/hr';
    document.getElementById('outLipidRate').innerText = lipidRate.toFixed(2) + ' mL/hr';
    document.getElementById('outDextroseConc').innerText = dextroseConc.toFixed(1) + ' %';
    document.getElementById('outNonProteinCal').innerText = nonProteinCal.toFixed(1) + ' kcal/kg/d';
    document.getElementById('outTotalCal').innerText = totalCal.toFixed(1) + ' kcal/kg/d';
    document.getElementById('outCalNitrogenRatio').innerText = calNitrogenRatio + ':1';
    document.getElementById('outOsmolarity').innerText = Math.round(osmolarity) + ' mOsm/L';

    // 8. Safety Guardrails & Alerts
    if (lineType === 'peripheral' && (dextroseConc > 12.5 || osmolarity > 900)) {
        alertBox.className = 'alert-banner alert-danger';
        alertBox.innerText = 'CRITICAL WARNING: Dextrose concentration (' + dextroseConc.toFixed(1) + '%) or Osmolarity (' + Math.round(osmolarity) + ' mOsm/L) exceeds safe peripheral limits (12.5% / 900 mOsm/L). Convert to Central Line or decrease GIR/osmolar load.';
        alertBox.style.display = 'block';
    } else if (dextroseConc > 20) {
        alertBox.className = 'alert-banner alert-warning';
        alertBox.innerText = 'CAUTION: High Dextrose concentration (' + dextroseConc.toFixed(1) + '%). Ensure central line access and monitor blood glucose levels closely.';
        alertBox.style.display = 'block';
    } else {
        alertBox.style.display = 'none';
    }
}
