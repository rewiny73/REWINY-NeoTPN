# REWINY NeoTPN - AI Assisted Neonatal TPN Clinical Workstation

A comprehensive web-based clinical decision support tool for calculating and managing Total Parenteral Nutrition (TPN) in neonatal patients.

## Overview

REWINY NeoTPN is a specialized medical application designed for healthcare professionals to:
- Calculate precise TPN formulations for neonatal patients
- Determine fluid requirements and infusion rates
- Monitor electrolyte and micronutrient requirements
- Calculate caloric intake and osmolarity
- Generate safety alerts for peripheral vs. central line compatibility
- Print compounding orders for pharmacy use

## Features

### 1. Patient Demographics
- Weight input (kg)
- Postnatal age (days)
- Gestational age (weeks)
- Line type selection (central or peripheral)

### 2. Fluid & Macronutrients
- Target fluid intake (mL/kg/day)
- Amino acid dosing (g/kg/day)
- Lipid emulsion dosing (g/kg/day)
- Glucose infusion rate (GIR) in mg/kg/min

### 3. Electrolytes & Additives
- Sodium, potassium, calcium, phosphate, magnesium
- All inputs with manual override capability
- Micro/trace element entry (zinc, selenium, carnitine)

### 4. Real-Time Calculations
- Total daily fluid requirements
- Aqueous TPN vs. lipid emulsion volumes
- Infusion rates (mL/hr)
- Dextrose concentration
- Caloric density and nitrogen ratios
- Osmolarity estimates

### 5. Safety Features
- **Critical alerts** for peripheral line incompatibility
- **Warning system** for high dextrose concentrations
- **Osmolarity monitoring** (900 mOsm/L peripheral limit)
- **Calorie-to-nitrogen ratio** tracking

## Getting Started

### Installation

Clone the repository:
```bash
git clone https://github.com/rewiny73/rewiny-neotpn.git
cd rewiny-neotpn
```

### Usage

Simply open `index.html` in a modern web browser:
```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (http-server)
npx http-server
```

Then navigate to `http://localhost:8000` in your browser.

## File Structure

```
rewiny-neotpn/
├── index.html          # Main application structure
├── styles.css          # Styling and layout
├── script.js           # Calculation engine and logic
├── README.md           # This file
├── package.json        # Project metadata
└── assets/
    └── logo.png        # Application logo
```

## Technical Details

### Calculation Engine

The application performs complex neonatal nutrition calculations:

1. **Fluid Requirements**: `Total Fluid = Weight (kg) × Target TFI (mL/kg/day)`
2. **Lipid Volume**: `Lipid Volume = Weight × Lipid Dose × 5 mL/g`
3. **Aqueous Volume**: `Aqueous = Total Fluid - Lipid Volume`
4. **Dextrose Concentration**: `(GIR × Weight × 1440) / (Aqueous Volume × 10)`
5. **Osmolarity**: Calculated from dextrose, amino acids, and electrolytes

### Safety Guardrails

- **Peripheral Line Limits**:
  - Dextrose ≤ 12.5%
  - Osmolarity ≤ 900 mOsm/L

- **Central Line Monitoring**:
  - Alert if dextrose > 20%
  - Blood glucose monitoring recommended

## Technology Stack

- **HTML5** - Semantic markup
- **CSS3** - Responsive design with glassmorphism
- **Vanilla JavaScript** - No external dependencies required
- **Print-optimized** - Direct PDF export capability

## Browser Compatibility

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Responsive Design

The application is fully responsive and works on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## Medical Disclaimers

⚠️ **IMPORTANT**: This tool is designed as a clinical decision support aid and should NOT be used as a replacement for professional medical judgment. Always:

1. Consult with attending physicians and clinical pharmacists
2. Verify all calculations independently
3. Follow institutional TPN protocols
4. Monitor patient response and adjust accordingly
5. Ensure appropriate laboratory monitoring (glucose, electrolytes, lipids)

## Features Coming Soon

- [ ] Backend API integration
- [ ] Patient data persistence
- [ ] Historical calculation tracking
- [ ] Lab value integration
- [ ] Mobile app version
- [ ] Multiple language support
- [ ] Integration with EHR systems

## Printing

Click "Print Compounding Order" to generate a printer-friendly version suitable for:
- Pharmacy preparation
- Medical records
- Patient files

## Support & Feedback

For issues, feature requests, or feedback, please open an issue on GitHub.

## License

This project is licensed under the MIT License - see LICENSE file for details.

## Authors

- **REWINY Development Team** - Clinical Workstation Design
- **rewiny73** - Repository maintainer

## Acknowledgments

- Neonatal nutrition guidelines (ASPEN, ESPEN)
- Clinical pharmacists in neonatology
- Pediatric care teams providing domain expertise

---

**Version**: 1.0.0  
**Last Updated**: August 2026  
**Status**: Active Development
