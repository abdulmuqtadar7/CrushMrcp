export interface LabValue {
  name: string;
  range: string;
  units: string;
}

export interface LabCategory {
  category: string;
  values: LabValue[];
}

export const LAB_VALUES: LabCategory[] = [
  {
    category: "Haematology",
    values: [
      { name: "Haemoglobin (M)", range: "135 – 175", units: "g/L" },
      { name: "Haemoglobin (F)", range: "115 – 155", units: "g/L" },
      { name: "MCV", range: "82 – 100", units: "fL" },
      { name: "Platelets", range: "150 – 400", units: "× 10⁹/L" },
      { name: "WBC", range: "4.0 – 11.0", units: "× 10⁹/L" },
      { name: "Neutrophils", range: "2.0 – 7.5", units: "× 10⁹/L" },
      { name: "Lymphocytes", range: "1.0 – 4.5", units: "× 10⁹/L" },
      { name: "Eosinophils", range: "0.04 – 0.4", units: "× 10⁹/L" },
      { name: "Reticulocytes", range: "0.5 – 2.5", units: "%" },
      { name: "ESR", range: "< 20", units: "mm/hr" },
      { name: "INR", range: "0.9 – 1.2", units: "" },
      { name: "APTT", range: "27 – 35", units: "s" },
      { name: "Fibrinogen", range: "1.8 – 4.0", units: "g/L" },
      { name: "Ferritin", range: "20 – 250", units: "µg/L" },
      { name: "Vitamin B12", range: "200 – 900", units: "ng/L" },
      { name: "Folate", range: "3.0 – 20", units: "µg/L" },
    ],
  },
  {
    category: "Biochemistry",
    values: [
      { name: "Sodium", range: "135 – 145", units: "mmol/L" },
      { name: "Potassium", range: "3.5 – 5.0", units: "mmol/L" },
      { name: "Urea", range: "2.5 – 7.5", units: "mmol/L" },
      { name: "Creatinine", range: "60 – 110", units: "µmol/L" },
      { name: "Glucose (fasting)", range: "3.5 – 6.0", units: "mmol/L" },
      { name: "HbA1c", range: "20 – 42 (< 6.0%)", units: "mmol/mol" },
      { name: "Calcium (corrected)", range: "2.20 – 2.60", units: "mmol/L" },
      { name: "Phosphate", range: "0.8 – 1.5", units: "mmol/L" },
      { name: "Magnesium", range: "0.7 – 1.0", units: "mmol/L" },
      { name: "Albumin", range: "35 – 50", units: "g/L" },
      { name: "Bilirubin", range: "3 – 17", units: "µmol/L" },
      { name: "ALT", range: "5 – 40", units: "U/L" },
      { name: "AST", range: "10 – 40", units: "U/L" },
      { name: "ALP", range: "40 – 130", units: "U/L" },
      { name: "GGT", range: "8 – 60", units: "U/L" },
      { name: "Amylase", range: "30 – 110", units: "U/L" },
      { name: "Lactate", range: "0.5 – 2.2", units: "mmol/L" },
      { name: "CRP", range: "< 5", units: "mg/L" },
    ],
  },
  {
    category: "Endocrinology",
    values: [
      { name: "TSH", range: "0.5 – 5.5", units: "mU/L" },
      { name: "Free T4", range: "9 – 18", units: "pmol/L" },
      { name: "Free T3", range: "3.0 – 7.0", units: "pmol/L" },
      { name: "Cortisol (9 am)", range: "150 – 700", units: "nmol/L" },
      { name: "Prolactin", range: "< 500", units: "mU/L" },
      { name: "PTH", range: "1.6 – 8.5", units: "pmol/L" },
      { name: "Vitamin D", range: "> 50", units: "nmol/L" },
    ],
  },
  {
    category: "Arterial Blood Gas (room air)",
    values: [
      { name: "pH", range: "7.35 – 7.45", units: "" },
      { name: "PaO₂", range: "10.6 – 13.3", units: "kPa" },
      { name: "PaCO₂", range: "4.7 – 6.0", units: "kPa" },
      { name: "Bicarbonate", range: "22 – 28", units: "mmol/L" },
      { name: "Base excess", range: "−2 to +2", units: "mmol/L" },
    ],
  },
  {
    category: "Cardiac & Lipids",
    values: [
      { name: "Troponin I", range: "< 14", units: "ng/L" },
      { name: "BNP", range: "< 100", units: "ng/L" },
      { name: "NT-proBNP", range: "< 400", units: "ng/L" },
      { name: "Total cholesterol", range: "< 5.0", units: "mmol/L" },
      { name: "LDL", range: "< 3.0", units: "mmol/L" },
      { name: "HDL", range: "> 1.0", units: "mmol/L" },
      { name: "Triglycerides", range: "< 1.7", units: "mmol/L" },
    ],
  },
  {
    category: "Cerebrospinal Fluid",
    values: [
      { name: "Opening pressure", range: "5 – 18", units: "cmH₂O" },
      { name: "Protein", range: "0.15 – 0.45", units: "g/L" },
      { name: "Glucose", range: "≥ 60% of plasma", units: "mmol/L" },
      { name: "WBC", range: "< 5", units: "/mm³" },
    ],
  },
];
