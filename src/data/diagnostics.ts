export type DiagnosticCategory =
  | 'Hematology'
  | 'Clinical Biochemistry'
  | 'Thyroid Testing'
  | 'Diabetes Monitoring'
  | 'Liver Function'
  | 'Kidney Function'
  | 'Lipid Testing'
  | 'Nutritional Markers'
  | 'General Health Screening';

export type CollectionPreferenceOption = 'Home Collection' | 'Collection Center';

export type FastingStatus =
  | 'Usually 8–12 hrs fasting'
  | 'Usually not required'
  | 'Confirm with laboratory';

export interface DiagnosticFaq {
  question: string;
  answer: string;
}

export interface DiagnosticTest {
  id: string;
  code: string;
  kind: 'test';
  name: string;
  abbreviation?: string;
  category: DiagnosticCategory;
  generalPurpose: string;
  whatItMeasures: string;
  specimenType: string;
  fastingStatus: FastingStatus;
  preparationGuidance: string;
  preparationChecklist: string[];
  illustrativePriceInr: number;
  collectionPreferences: CollectionPreferenceOption[];
  relatedTestIds: string[];
  keywords: string[];
  faqs: DiagnosticFaq[];
}

export interface HealthPackage {
  id: string;
  code: string;
  kind: 'package';
  name: string;
  category: DiagnosticCategory;
  generalPurpose: string;
  includedTestIds: string[];
  specimenSummary: string;
  fastingStatus: FastingStatus;
  preparationGuidance: string;
  preparationChecklist: string[];
  illustrativePriceInr: number;
  collectionPreferences: CollectionPreferenceOption[];
  relatedTestIds: string[];
  keywords: string[];
  faqs: DiagnosticFaq[];
}

export type CatalogueItem = DiagnosticTest | HealthPackage;

export const DIAGNOSTIC_CATEGORIES: {
  name: DiagnosticCategory;
  code: string;
  summary: string;
}[] = [
  {
    name: 'Hematology',
    code: 'CAT-01',
    summary: 'Cellular blood parameters including erythrocytes, leukocytes, hemoglobin, and platelets.',
  },
  {
    name: 'Clinical Biochemistry',
    code: 'CAT-02',
    summary: 'Circulating electrolytes, mineral balance, and systemic inflammatory markers.',
  },
  {
    name: 'Thyroid Testing',
    code: 'CAT-03',
    summary: 'Pituitary and thyroid hormone markers used in endocrine evaluation.',
  },
  {
    name: 'Diabetes Monitoring',
    code: 'CAT-04',
    summary: 'Short-term glucose measurements and multi-month glycemic indicators.',
  },
  {
    name: 'Liver Function',
    code: 'CAT-05',
    summary: 'Hepatic enzymes and bilirubin fractions assessed in routine chemistry panels.',
  },
  {
    name: 'Kidney Function',
    code: 'CAT-06',
    summary: 'Nitrogenous waste markers and serum creatinine measured for renal assessment.',
  },
  {
    name: 'Lipid Testing',
    code: 'CAT-07',
    summary: 'Cholesterol subfractions and serum triglycerides evaluated in cardiovascular panels.',
  },
  {
    name: 'Nutritional Markers',
    code: 'CAT-08',
    summary: 'Fat-soluble vitamins, B-group cofactors, iron stores, and mineral status.',
  },
  {
    name: 'General Health Screening',
    code: 'CAT-09',
    summary: 'Foundational urinalysis and multi-system illustrative health-screening panels.',
  },
];

export const DIAGNOSTIC_TESTS: DiagnosticTest[] = [
  {
    id: 'cbc',
    code: 'LC-HEM-001',
    kind: 'test',
    name: 'Complete Blood Count',
    abbreviation: 'CBC',
    category: 'Hematology',
    generalPurpose:
      'Provides an overview of the primary cellular components circulating in peripheral blood.',
    whatItMeasures:
      'Assesses red blood cell count, white blood cell count and differential, hemoglobin concentration, hematocrit, red cell indices, and platelet count.',
    specimenType: 'Whole blood (EDTA tube)',
    fastingStatus: 'Usually not required',
    preparationGuidance:
      'Fasting is generally not required when ordered alone. Maintain normal hydration unless combined with fasting tests.',
    preparationChecklist: [
      'Confirm whether additional fasting tests are scheduled during the same draw.',
      'Drink plain water beforehand to support routine venipuncture.',
      'Inform the collector about any routine medications if requested by your clinician.',
    ],
    illustrativePriceInr: 350,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['hgb', 'esr', 'plt'],
    keywords: ['cbc', 'blood count', 'wbc', 'rbc', 'hematology', 'hemogram'],
    faqs: [
      {
        question: 'Does a Complete Blood Count always require fasting?',
        answer:
          'When performed independently, fasting is typically unnecessary. If scheduled alongside fasting glucose or lipid measurements, follow the fasting instruction for the combined visit.',
      },
      {
        question: 'Why might reference intervals vary across laboratories?',
        answer:
          'Reference intervals depend on analytical instrumentation, reagent methodology, age, and population calibration standards.',
      },
    ],
  },
  {
    id: 'hgb',
    code: 'LC-HEM-002',
    kind: 'test',
    name: 'Hemoglobin',
    abbreviation: 'Hb',
    category: 'Hematology',
    generalPurpose:
      'Measures the oxygen-carrying protein present within red blood cells.',
    whatItMeasures:
      'Quantifies total hemoglobin concentration in venous or capillary whole blood.',
    specimenType: 'Whole blood (EDTA tube)',
    fastingStatus: 'Usually not required',
    preparationGuidance:
      'No specialized dietary fasting is typically required. Confirm exact instructions with the laboratory if paired with iron studies.',
    preparationChecklist: [
      'Stay normally hydrated prior to specimen collection.',
      'Confirm with the issuing laboratory if combined with serum ferritin.',
    ],
    illustrativePriceInr: 180,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['cbc', 'ferritin', 'esr'],
    keywords: ['hemoglobin', 'hb', 'hgb', 'anemia check', 'blood'],
    faqs: [
      {
        question: 'Is Hemoglobin included inside a Complete Blood Count?',
        answer:
          'Yes. Standard Complete Blood Count panels include hemoglobin alongside red cell indices and cellular counts.',
      },
    ],
  },
  {
    id: 'esr',
    code: 'LC-HEM-003',
    kind: 'test',
    name: 'Erythrocyte Sedimentation Rate',
    abbreviation: 'ESR',
    category: 'Hematology',
    generalPurpose:
      'Observes the rate at which red blood cells settle in a vertical tube over one hour as a non-specific inflammatory indicator.',
    whatItMeasures:
      'Measures the sedimentation distance of erythrocytes in anticoagulated blood over a standardized time interval.',
    specimenType: 'Whole blood (EDTA or Sodium Citrate tube)',
    fastingStatus: 'Usually not required',
    preparationGuidance:
      'Fasting is typically not required. Verify specific tube and timing instructions with your laboratory.',
    preparationChecklist: [
      'Maintain usual hydration before collection.',
      'Follow laboratory guidance if ordered with other blood panels.',
    ],
    illustrativePriceInr: 200,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['cbc', 'crp'],
    keywords: ['esr', 'sed rate', 'inflammation', 'erythrocyte'],
    faqs: [
      {
        question: 'How does ESR differ from C-Reactive Protein?',
        answer:
          'Both are general markers associated with inflammatory activity, though they measure different physical and biochemical properties and respond on different timelines.',
      },
    ],
  },
  {
    id: 'plt',
    code: 'LC-HEM-004',
    kind: 'test',
    name: 'Platelet Count',
    abbreviation: 'PLT',
    category: 'Hematology',
    generalPurpose:
      'Quantifies circulating platelets, the cellular fragments involved in normal blood clotting.',
    whatItMeasures:
      'Determines platelet concentration per microliter of whole blood.',
    specimenType: 'Whole blood (EDTA tube)',
    fastingStatus: 'Usually not required',
    preparationGuidance:
      'No fasting is generally required. Continue prescribed medications unless specifically advised otherwise by your clinician.',
    preparationChecklist: [
      'Do not discontinue prescribed medication without clinician direction.',
      'Ensure adequate hydration before venipuncture.',
    ],
    illustrativePriceInr: 220,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['cbc', 'hgb'],
    keywords: ['platelet', 'plt', 'thrombocyte', 'clotting'],
    faqs: [
      {
        question: 'Is a standalone platelet count different from a CBC?',
        answer:
          'A standalone platelet count isolates thrombocyte concentration, whereas a CBC reports red cells, white cells, and platelets together.',
      },
    ],
  },
  {
    id: 'fbg',
    code: 'LC-DIA-001',
    kind: 'test',
    name: 'Fasting Blood Glucose',
    abbreviation: 'FBG',
    category: 'Diabetes Monitoring',
    generalPurpose:
      'Evaluates circulating blood sugar concentration following an overnight period without caloric intake.',
    whatItMeasures:
      'Measures plasma glucose concentration after a defined fasting interval.',
    specimenType: 'Venous plasma (Sodium Fluoride tube)',
    fastingStatus: 'Usually 8–12 hrs fasting',
    preparationGuidance:
      'Typically requires 8 to 12 hours of fasting with only plain water permitted. Confirm exact fasting window and medication timing with your prescribing clinician.',
    preparationChecklist: [
      'Avoid food, tea, coffee, milk, or sweetened beverages for 8–12 hours prior, unless instructed otherwise.',
      'Plain drinking water is generally permitted and encouraged.',
      'Confirm timing of glucose-lowering medications with your clinician before fasting.',
    ],
    illustrativePriceInr: 150,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['rbg', 'hba1c', 'kft'],
    keywords: ['fasting glucose', 'fbg', 'fbs', 'blood sugar', 'diabetes'],
    faqs: [
      {
        question: 'Can I drink plain water during the fasting period?',
        answer:
          'Plain, unflavored water is generally permitted and helps maintain hydration for easier blood collection. Confirm exact rules with the laboratory.',
      },
    ],
  },
  {
    id: 'rbg',
    code: 'LC-DIA-002',
    kind: 'test',
    name: 'Random Blood Glucose',
    abbreviation: 'RBG',
    category: 'Diabetes Monitoring',
    generalPurpose:
      'Measures circulating blood glucose concentration at any time of day regardless of recent meals.',
    whatItMeasures:
      'Quantifies plasma glucose at the specific time of specimen collection.',
    specimenType: 'Venous plasma (Sodium Fluoride tube)',
    fastingStatus: 'Usually not required',
    preparationGuidance:
      'No fasting is required. Note the approximate time of your last meal if the collector asks for context.',
    preparationChecklist: [
      'Note the time of your most recent meal or snack.',
      'Follow normal hydration habits prior to collection.',
    ],
    illustrativePriceInr: 150,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['fbg', 'hba1c'],
    keywords: ['random glucose', 'rbg', 'rbs', 'blood sugar'],
    faqs: [
      {
        question: 'Why does meal timing matter on a Random Blood Glucose record?',
        answer:
          'Clinicians review glucose values alongside meal timing to understand post-meal versus baseline glycemic variation.',
      },
    ],
  },
  {
    id: 'hba1c',
    code: 'LC-DIA-003',
    kind: 'test',
    name: 'Glycated Hemoglobin',
    abbreviation: 'HbA1c',
    category: 'Diabetes Monitoring',
    generalPurpose:
      'Reflects average blood glucose exposure over approximately the preceding two to three months.',
    whatItMeasures:
      'Determines the percentage of hemoglobin molecules bound to glucose inside red blood cells.',
    specimenType: 'Whole blood (EDTA tube)',
    fastingStatus: 'Usually not required',
    preparationGuidance:
      'Fasting is not required for HbA1c alone because it reflects multi-month red blood cell glucose binding rather than immediate dietary intake.',
    preparationChecklist: [
      'No special dietary restriction is typically required for HbA1c alone.',
      'Confirm fasting status only if scheduled alongside Fasting Blood Glucose or Lipid Profile.',
    ],
    illustrativePriceInr: 550,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['fbg', 'rbg', 'lipid-profile'],
    keywords: ['hba1c', 'a1c', 'glycated hemoglobin', 'diabetes monitoring'],
    faqs: [
      {
        question: 'Does eating breakfast affect an HbA1c measurement?',
        answer:
          'A single meal generally does not alter HbA1c, as the marker reflects glucose attachment over the lifespan of red blood cells.',
      },
    ],
  },
  {
    id: 'lipid-profile',
    code: 'LC-LIP-001',
    kind: 'test',
    name: 'Lipid Profile',
    abbreviation: 'LIPID',
    category: 'Lipid Testing',
    generalPurpose:
      'Evaluates multiple circulating blood lipids commonly reviewed in cardiovascular risk assessment.',
    whatItMeasures:
      'Typically encompasses Total Cholesterol, HDL Cholesterol, LDL Cholesterol, Triglycerides, and derived lipid ratios.',
    specimenType: 'Venous serum',
    fastingStatus: 'Confirm with laboratory',
    preparationGuidance:
      'Depending on laboratory protocol and clinician preference, a 9–12 hour overnight fast (with plain water allowed) may be requested, especially when triglycerides are evaluated. Confirm before your visit.',
    preparationChecklist: [
      'Verify with your clinician or laboratory whether a fasting or non-fasting draw is preferred.',
      'Avoid alcohol for 24 hours prior if advised by your laboratory.',
      'Drink plain water normally to maintain hydration.',
    ],
    illustrativePriceInr: 680,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['total-chol', 'hdl-chol', 'ldl-chol', 'triglycerides'],
    keywords: ['lipid profile', 'cholesterol', 'triglycerides', 'hdl', 'ldl'],
    faqs: [
      {
        question: 'Is fasting always mandatory for a Lipid Profile?',
        answer:
          'Protocols vary. While many laboratories prefer 9–12 hours of fasting for consistent triglyceride measurement, some clinicians request non-fasting lipid panels. Always confirm locally.',
      },
    ],
  },
  {
    id: 'total-chol',
    code: 'LC-LIP-002',
    kind: 'test',
    name: 'Total Cholesterol',
    abbreviation: 'TC',
    category: 'Lipid Testing',
    generalPurpose:
      'Quantifies the combined concentration of cholesterol carried across blood lipoproteins.',
    whatItMeasures:
      'Measures serum total cholesterol concentration.',
    specimenType: 'Venous serum',
    fastingStatus: 'Confirm with laboratory',
    preparationGuidance:
      'May be performed fasting or non-fasting depending on clinical instruction. Confirm with the laboratory if ordered alongside triglycerides.',
    preparationChecklist: [
      'Confirm fasting preference with your prescribing clinician or laboratory.',
      'Maintain usual hydration prior to collection.',
    ],
    illustrativePriceInr: 220,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['lipid-profile', 'hdl-chol', 'ldl-chol'],
    keywords: ['total cholesterol', 'cholesterol', 'lipid'],
    faqs: [
      {
        question: 'Why is Total Cholesterol often paired with HDL and LDL?',
        answer:
          'Total cholesterol combines different lipoprotein fractions, so clinicians typically interpret it alongside HDL, LDL, and triglycerides.',
      },
    ],
  },
  {
    id: 'hdl-chol',
    code: 'LC-LIP-003',
    kind: 'test',
    name: 'HDL Cholesterol',
    abbreviation: 'HDL-C',
    category: 'Lipid Testing',
    generalPurpose:
      'Measures high-density lipoprotein cholesterol fraction in blood serum.',
    whatItMeasures:
      'Quantifies cholesterol transported by high-density lipoprotein particles.',
    specimenType: 'Venous serum',
    fastingStatus: 'Confirm with laboratory',
    preparationGuidance:
      'Confirm fasting instructions with the laboratory, particularly if bundled with a complete Lipid Profile.',
    preparationChecklist: [
      'Verify whether fasting is needed for companion tests.',
      'Keep hydrated with plain water.',
    ],
    illustrativePriceInr: 260,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['lipid-profile', 'ldl-chol', 'total-chol'],
    keywords: ['hdl', 'hdl cholesterol', 'lipoprotein'],
    faqs: [
      {
        question: 'Can HDL Cholesterol be drawn without fasting?',
        answer:
          'HDL values generally show minimal immediate post-meal shift, though laboratories often standardize the full lipid panel under fasting conditions.',
      },
    ],
  },
  {
    id: 'ldl-chol',
    code: 'LC-LIP-004',
    kind: 'test',
    name: 'LDL Cholesterol',
    abbreviation: 'LDL-C',
    category: 'Lipid Testing',
    generalPurpose:
      'Quantifies low-density lipoprotein cholesterol in circulating blood serum.',
    whatItMeasures:
      'Measures or calculates cholesterol carried by low-density lipoprotein particles.',
    specimenType: 'Venous serum',
    fastingStatus: 'Confirm with laboratory',
    preparationGuidance:
      'Often collected after an overnight fast when calculated alongside triglycerides. Confirm exact preparation with the laboratory.',
    preparationChecklist: [
      'Confirm whether direct measurement or calculated LDL is ordered, as fasting requirements may differ.',
      'Avoid heavy, high-fat meals immediately before collection if fasting is requested.',
    ],
    illustrativePriceInr: 290,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['lipid-profile', 'hdl-chol', 'triglycerides'],
    keywords: ['ldl', 'ldl cholesterol', 'lipoprotein'],
    faqs: [
      {
        question: 'What is the difference between direct and calculated LDL?',
        answer:
          'Direct LDL measures the lipoprotein fraction chemically, whereas calculated LDL derives the estimate from Total Cholesterol, HDL, and Triglycerides.',
      },
    ],
  },
  {
    id: 'triglycerides',
    code: 'LC-LIP-005',
    kind: 'test',
    name: 'Triglycerides',
    abbreviation: 'TG',
    category: 'Lipid Testing',
    generalPurpose:
      'Measures circulating triglycerides, a primary form of dietary and stored lipid energy in blood.',
    whatItMeasures:
      'Quantifies serum triglyceride concentration.',
    specimenType: 'Venous serum',
    fastingStatus: 'Usually 8–12 hrs fasting',
    preparationGuidance:
      'An overnight fast of 9–12 hours (water allowed) is commonly advised because recent meals directly influence triglyceride levels. Confirm with your laboratory.',
    preparationChecklist: [
      'Fast for 9–12 hours if advised by your clinician or laboratory.',
      'Avoid alcohol for 24 hours prior to testing.',
      'Drink plain water normally.',
    ],
    illustrativePriceInr: 260,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['lipid-profile', 'total-chol', 'ldl-chol'],
    keywords: ['triglycerides', 'tg', 'lipids', 'fats'],
    faqs: [
      {
        question: 'Why are triglycerides sensitive to recent meals?',
        answer:
          'Dietary fats enter the bloodstream as triglyceride-rich particles shortly after eating, temporarily elevating serum concentrations.',
      },
    ],
  },
  {
    id: 'lft',
    code: 'LC-LIV-001',
    kind: 'test',
    name: 'Liver Function Test',
    abbreviation: 'LFT',
    category: 'Liver Function',
    generalPurpose:
      'Groups enzymatic, protein, and bilirubin measurements commonly reviewed to assess hepatic activity.',
    whatItMeasures:
      'Typically includes ALT, AST, Alkaline Phosphatase, Total and Direct Bilirubin, Total Protein, and Albumin.',
    specimenType: 'Venous serum',
    fastingStatus: 'Confirm with laboratory',
    preparationGuidance:
      'Many laboratories accept non-fasting specimens for LFT, while some prefer an 8–12 hour fast to minimize lipemia. Confirm with the laboratory.',
    preparationChecklist: [
      'Check with the laboratory whether fasting is preferred for your specific panel.',
      'Avoid alcohol before testing if requested by your clinician.',
      'Inform your clinician about supplements or medications you regularly take.',
    ],
    illustrativePriceInr: 720,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['alt', 'ast', 'bilirubin', 'kft'],
    keywords: ['lft', 'liver function', 'hepatic', 'enzymes', 'bilirubin'],
    faqs: [
      {
        question: 'Which markers are commonly grouped inside an LFT panel?',
        answer:
          'Standard panels typically include liver transaminases (ALT, AST), alkaline phosphatase, bilirubin fractions, albumin, and total serum protein.',
      },
    ],
  },
  {
    id: 'alt',
    code: 'LC-LIV-002',
    kind: 'test',
    name: 'Alanine Aminotransferase',
    abbreviation: 'ALT / SGPT',
    category: 'Liver Function',
    generalPurpose:
      'Measures an intracellular enzyme concentrated primarily within liver tissue.',
    whatItMeasures:
      'Quantifies enzymatic activity of ALT in blood serum.',
    specimenType: 'Venous serum',
    fastingStatus: 'Usually not required',
    preparationGuidance:
      'Fasting is typically not required when ordered alone. Avoid strenuous unaccustomed exercise immediately prior if advised.',
    preparationChecklist: [
      'Confirm fasting only if ordered alongside fasting metabolic panels.',
      'Maintain standard hydration.',
    ],
    illustrativePriceInr: 240,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['lft', 'ast', 'bilirubin'],
    keywords: ['alt', 'sgpt', 'liver enzyme', 'aminotransferase'],
    faqs: [
      {
        question: 'Why is ALT also referred to as SGPT?',
        answer:
          'SGPT (Serum Glutamic Pyruvic Transaminase) is the historical clinical name for Alanine Aminotransferase.',
      },
    ],
  },
  {
    id: 'ast',
    code: 'LC-LIV-003',
    kind: 'test',
    name: 'Aspartate Aminotransferase',
    abbreviation: 'AST / SGOT',
    category: 'Liver Function',
    generalPurpose:
      'Measures an enzyme present in hepatic, cardiac, and skeletal muscle tissues.',
    whatItMeasures:
      'Quantifies serum AST enzymatic activity.',
    specimenType: 'Venous serum',
    fastingStatus: 'Usually not required',
    preparationGuidance:
      'No fasting is typically necessary. Confirm with the laboratory if combined with other chemistry tests.',
    preparationChecklist: [
      'Avoid intense physical exertion shortly before blood draw if advised by your clinician.',
      'Stay normally hydrated.',
    ],
    illustrativePriceInr: 240,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['lft', 'alt', 'bilirubin'],
    keywords: ['ast', 'sgot', 'liver enzyme', 'aspartate'],
    faqs: [
      {
        question: 'Why are AST and ALT frequently evaluated together?',
        answer:
          'Clinicians often compare AST and ALT together because their relative patterns provide broader clinical context.',
      },
    ],
  },
  {
    id: 'bilirubin',
    code: 'LC-LIV-004',
    kind: 'test',
    name: 'Bilirubin (Total & Direct)',
    abbreviation: 'BIL',
    category: 'Liver Function',
    generalPurpose:
      'Measures total and conjugated bilirubin fractions produced during normal red blood cell turnover.',
    whatItMeasures:
      'Quantifies total bilirubin, direct (conjugated) bilirubin, and calculated indirect bilirubin in serum.',
    specimenType: 'Venous serum (light-protected)',
    fastingStatus: 'Confirm with laboratory',
    preparationGuidance:
      'Some laboratories recommend 4–8 hours of fasting prior to bilirubin collection. Confirm exact guidance locally.',
    preparationChecklist: [
      'Verify fasting preference with the collecting laboratory.',
      'Specimen tubes are handled away from strong light after collection.',
    ],
    illustrativePriceInr: 250,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['lft', 'alt', 'ast'],
    keywords: ['bilirubin', 'total bilirubin', 'direct bilirubin', 'liver'],
    faqs: [
      {
        question: 'Why are bilirubin specimens shielded from bright light?',
        answer:
          'Bilirubin is photosensitive and can degrade when exposed to prolonged direct light prior to analysis.',
      },
    ],
  },
  {
    id: 'kft',
    code: 'LC-KID-001',
    kind: 'test',
    name: 'Kidney Function Test',
    abbreviation: 'KFT / RFT',
    category: 'Kidney Function',
    generalPurpose:
      'Groups serum markers commonly examined to evaluate renal filtration and fluid-electrolyte balance.',
    whatItMeasures:
      'Typically evaluates Serum Creatinine, Blood Urea, Uric Acid, and core serum electrolytes.',
    specimenType: 'Venous serum',
    fastingStatus: 'Confirm with laboratory',
    preparationGuidance:
      'Routine KFT often requires no strict fasting, though some panels request avoiding heavy protein meals beforehand. Confirm with the laboratory.',
    preparationChecklist: [
      'Stay adequately hydrated with plain water.',
      'Confirm whether fasting is required due to companion tests.',
    ],
    illustrativePriceInr: 700,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['creatinine', 'urea', 'electrolytes', 'urinalysis'],
    keywords: ['kft', 'rft', 'kidney function', 'renal profile', 'creatinine'],
    faqs: [
      {
        question: 'Is hydration important before a Kidney Function Test?',
        answer:
          'Yes. Normal plain-water hydration helps prevent dehydration-related shifts in urea and creatinine concentration.',
      },
    ],
  },
  {
    id: 'creatinine',
    code: 'LC-KID-002',
    kind: 'test',
    name: 'Serum Creatinine',
    abbreviation: 'CREAT',
    category: 'Kidney Function',
    generalPurpose:
      'Measures a muscle metabolism byproduct filtered from blood by the kidneys.',
    whatItMeasures:
      'Quantifies serum creatinine concentration, frequently used alongside age and sex to calculate eGFR.',
    specimenType: 'Venous serum',
    fastingStatus: 'Usually not required',
    preparationGuidance:
      'Strict fasting is typically unnecessary. Avoid heavy cooked meat meals or intense resistance exercise right before collection if advised.',
    preparationChecklist: [
      'Maintain normal water intake before blood draw.',
      'Mention creatine supplements to your clinician when reviewing results.',
    ],
    illustrativePriceInr: 210,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['kft', 'urea', 'electrolytes'],
    keywords: ['creatinine', 'serum creatinine', 'egfr', 'kidney'],
    faqs: [
      {
        question: 'Can heavy exercise or supplements influence creatinine?',
        answer:
          'Muscle mass, intense recent exertion, and creatine supplementation can influence serum creatinine concentrations, which clinicians take into account.',
      },
    ],
  },
  {
    id: 'urea',
    code: 'LC-KID-003',
    kind: 'test',
    name: 'Blood Urea',
    abbreviation: 'UREA',
    category: 'Kidney Function',
    generalPurpose:
      'Measures circulating urea formed from protein metabolism and excreted via the kidneys.',
    whatItMeasures:
      'Quantifies serum urea (or Blood Urea Nitrogen depending on laboratory reporting format).',
    specimenType: 'Venous serum',
    fastingStatus: 'Usually not required',
    preparationGuidance:
      'Fasting is generally not required. Maintain normal hydration prior to collection.',
    preparationChecklist: [
      'Drink plain water normally before collection.',
      'Confirm instructions if paired with fasting panels.',
    ],
    illustrativePriceInr: 200,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['kft', 'creatinine', 'uric-acid'],
    keywords: ['blood urea', 'bun', 'urea', 'renal'],
    faqs: [
      {
        question: 'What is the difference between Blood Urea and BUN?',
        answer:
          'Both reflect the same analyte expressed differently: Blood Urea reports the whole urea molecule, whereas BUN reports only the nitrogen component.',
      },
    ],
  },
  {
    id: 'electrolytes',
    code: 'LC-BIO-001',
    kind: 'test',
    name: 'Electrolyte Panel',
    abbreviation: 'LYTES',
    category: 'Clinical Biochemistry',
    generalPurpose:
      'Measures key charged minerals responsible for fluid balance, nerve signaling, and acid-base stability.',
    whatItMeasures:
      'Typically measures Sodium (Na+), Potassium (K+), and Chloride (Cl-) in serum.',
    specimenType: 'Venous serum',
    fastingStatus: 'Usually not required',
    preparationGuidance:
      'No fasting is generally required. Prolonged tourniquet clenching during blood draw is avoided by the phlebotomist to preserve potassium accuracy.',
    preparationChecklist: [
      'Remain relaxed during venipuncture and avoid repeated fist pumping.',
      'Confirm with your clinician regarding medications affecting fluid balance.',
    ],
    illustrativePriceInr: 450,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['kft', 'creatinine', 'calcium'],
    keywords: ['electrolytes', 'sodium', 'potassium', 'chloride', 'na', 'k'],
    faqs: [
      {
        question: 'Why does the collector ask me not to clench my fist repeatedly?',
        answer:
          'Repeated fist clenching before venipuncture can temporarily alter local potassium measurements.',
      },
    ],
  },
  {
    id: 'thyroid-profile',
    code: 'LC-THY-001',
    kind: 'test',
    name: 'Thyroid Profile (Total / Free Panel)',
    abbreviation: 'TFT',
    category: 'Thyroid Testing',
    generalPurpose:
      'Evaluates pituitary thyroid-stimulating hormone alongside circulating thyroid hormones.',
    whatItMeasures:
      'Typically assesses TSH, T3 (or Free T3), and T4 (or Free T4) in blood serum.',
    specimenType: 'Venous serum',
    fastingStatus: 'Usually not required',
    preparationGuidance:
      'Fasting is generally not mandatory. Morning collection is often preferred for consistency, and high-dose biotin supplements may interfere with certain assays—consult your clinician.',
    preparationChecklist: [
      'Try to schedule morning draws consistently if monitoring over time.',
      'Inform your clinician and laboratory if you take biotin (Vitamin B7) supplements.',
      'Do not alter prescribed thyroid medication timing without consulting your clinician.',
    ],
    illustrativePriceInr: 650,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['tsh', 'free-t3', 'free-t4'],
    keywords: ['thyroid profile', 'tft', 'tsh', 't3', 't4', 'thyroid'],
    faqs: [
      {
        question: 'Should thyroid hormone tablets be taken before or after the blood draw?',
        answer:
          'Instructions differ based on what your clinician wants to evaluate. Confirm directly with your prescribing clinician before changing medication timing.',
      },
    ],
  },
  {
    id: 'tsh',
    code: 'LC-THY-002',
    kind: 'test',
    name: 'Thyroid Stimulating Hormone',
    abbreviation: 'TSH',
    category: 'Thyroid Testing',
    generalPurpose:
      'Measures the pituitary hormone that regulates thyroid gland hormone production.',
    whatItMeasures:
      'Quantifies ultrasensitive TSH concentration in venous serum.',
    specimenType: 'Venous serum',
    fastingStatus: 'Usually not required',
    preparationGuidance:
      'No fasting is required. Because TSH shows mild diurnal variation, collecting at a similar time of day helps serial comparisons.',
    preparationChecklist: [
      'Note any biotin-containing supplements before testing.',
      'Keep collection timing consistent for follow-up measurements if advised.',
    ],
    illustrativePriceInr: 320,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['thyroid-profile', 'free-t3', 'free-t4'],
    keywords: ['tsh', 'thyroid stimulating hormone', 'pituitary', 'thyroid'],
    faqs: [
      {
        question: 'Does time of day affect TSH measurements?',
        answer:
          'TSH exhibits natural circadian fluctuations, typically peaking overnight and dipping in the afternoon, so clinicians often prefer consistent morning timing.',
      },
    ],
  },
  {
    id: 'free-t3',
    code: 'LC-THY-003',
    kind: 'test',
    name: 'Free Triiodothyronine',
    abbreviation: 'FT3',
    category: 'Thyroid Testing',
    generalPurpose:
      'Measures the unbound, biologically active fraction of triiodothyronine in circulation.',
    whatItMeasures:
      'Quantifies unbound Free T3 concentration in serum.',
    specimenType: 'Venous serum',
    fastingStatus: 'Usually not required',
    preparationGuidance:
      'Fasting is not typically required. Disclose high-dose biotin supplements and thyroid medication timing to your clinician.',
    preparationChecklist: [
      'Report biotin or multivitamin usage during laboratory check-in.',
      'Confirm medication timing with your prescribing clinician.',
    ],
    illustrativePriceInr: 380,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['thyroid-profile', 'tsh', 'free-t4'],
    keywords: ['free t3', 'ft3', 'triiodothyronine', 'thyroid'],
    faqs: [
      {
        question: 'Why measure Free T3 instead of Total T3?',
        answer:
          'Free T3 evaluates the unbound hormone available to tissues without being affected by variations in carrier binding proteins.',
      },
    ],
  },
  {
    id: 'free-t4',
    code: 'LC-THY-004',
    kind: 'test',
    name: 'Free Thyroxine',
    abbreviation: 'FT4',
    category: 'Thyroid Testing',
    generalPurpose:
      'Measures the unbound circulating fraction of thyroxine produced by the thyroid gland.',
    whatItMeasures:
      'Quantifies Free T4 concentration in venous serum.',
    specimenType: 'Venous serum',
    fastingStatus: 'Usually not required',
    preparationGuidance:
      'Fasting is not typically required. Confirm whether thyroid replacement doses should be taken after the draw.',
    preparationChecklist: [
      'Confirm hormone tablet timing with your prescribing clinician.',
      'Mention high-dose biotin supplementation prior to collection.',
    ],
    illustrativePriceInr: 380,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['thyroid-profile', 'tsh', 'free-t3'],
    keywords: ['free t4', 'ft4', 'thyroxine', 'thyroid'],
    faqs: [
      {
        question: 'How do Free T4 and TSH work together?',
        answer:
          'TSH signals the thyroid gland to produce T4; clinicians frequently review both together to evaluate endocrine feedback.',
      },
    ],
  },
  {
    id: 'vitamin-d',
    code: 'LC-NUT-001',
    kind: 'test',
    name: 'Vitamin D (25-Hydroxy)',
    abbreviation: '25-OH Vit D',
    category: 'Nutritional Markers',
    generalPurpose:
      'Assesses circulating 25-hydroxyvitamin D, the primary indicator of systemic vitamin D stores.',
    whatItMeasures:
      'Measures total serum 25-hydroxyvitamin D (D2 and D3 fractions).',
    specimenType: 'Venous serum',
    fastingStatus: 'Usually not required',
    preparationGuidance:
      'No fasting is typically required. Inform your clinician about any vitamin D supplementation doses.',
    preparationChecklist: [
      'No fasting needed when ordered alone.',
      'Keep note of recent vitamin supplements to share with your clinician.',
    ],
    illustrativePriceInr: 1150,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['calcium', 'vitamin-b12', 'ferritin'],
    keywords: ['vitamin d', '25-oh', 'cholecalciferol', 'bone health', 'nutrition'],
    faqs: [
      {
        question: 'Why is 25-hydroxyvitamin D measured rather than active 1,25-dihydroxyvitamin D?',
        answer:
          '25-hydroxyvitamin D has a longer circulating half-life and better reflects overall nutritional reserves.',
      },
    ],
  },
  {
    id: 'vitamin-b12',
    code: 'LC-NUT-002',
    kind: 'test',
    name: 'Vitamin B12',
    abbreviation: 'B12',
    category: 'Nutritional Markers',
    generalPurpose:
      'Measures circulating cobalamin, an essential micronutrient involved in red blood cell formation and nerve function.',
    whatItMeasures:
      'Quantifies serum Vitamin B12 concentration.',
    specimenType: 'Venous serum',
    fastingStatus: 'Confirm with laboratory',
    preparationGuidance:
      'Some laboratories recommend 6–8 hours of fasting prior to Vitamin B12 testing, while others accept non-fasting samples. Confirm with the laboratory.',
    preparationChecklist: [
      'Confirm whether your laboratory prefers a morning fasting specimen.',
      'Avoid taking B12 supplements immediately before the draw unless instructed otherwise.',
    ],
    illustrativePriceInr: 850,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['cbc', 'vitamin-d', 'ferritin'],
    keywords: ['vitamin b12', 'cobalamin', 'b12', 'nutrition'],
    faqs: [
      {
        question: 'Can recent B12 supplements temporarily change blood measurements?',
        answer:
          'Recent high-dose oral supplements or injections can influence serum B12 readings, so share supplement timing with your clinician.',
      },
    ],
  },
  {
    id: 'ferritin',
    code: 'LC-NUT-003',
    kind: 'test',
    name: 'Serum Ferritin',
    abbreviation: 'FERR',
    category: 'Nutritional Markers',
    generalPurpose:
      'Evaluates ferritin, the primary intracellular protein responsible for iron storage.',
    whatItMeasures:
      'Quantifies circulating serum ferritin concentration.',
    specimenType: 'Venous serum',
    fastingStatus: 'Confirm with laboratory',
    preparationGuidance:
      'Confirm fasting requirements if combined with a broader iron study panel. Morning collection is frequently preferred.',
    preparationChecklist: [
      'Confirm with the laboratory whether iron tablets should be paused briefly prior to testing.',
      'Schedule morning collection when paired with serum iron studies.',
    ],
    illustrativePriceInr: 680,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['iron-studies', 'hgb', 'cbc'],
    keywords: ['ferritin', 'iron stores', 'anemia', 'iron'],
    faqs: [
      {
        question: 'Why might ferritin be elevated during minor illness?',
        answer:
          'Ferritin acts as an acute-phase reactant in addition to reflecting iron reserves, so clinicians interpret it in clinical context.',
      },
    ],
  },
  {
    id: 'calcium',
    code: 'LC-BIO-002',
    kind: 'test',
    name: 'Serum Calcium',
    abbreviation: 'Ca',
    category: 'Clinical Biochemistry',
    generalPurpose:
      'Measures circulating calcium involved in bone mineralization, neuromuscular transmission, and cellular signaling.',
    whatItMeasures:
      'Quantifies total serum calcium concentration.',
    specimenType: 'Venous serum',
    fastingStatus: 'Usually not required',
    preparationGuidance:
      'Fasting is usually unnecessary, though avoiding calcium supplements immediately before collection is commonly advised. Confirm with the laboratory.',
    preparationChecklist: [
      'Maintain relaxed posture during collection without prolonged tourniquet compression.',
      'Confirm whether calcium supplements should wait until after the blood draw.',
    ],
    illustrativePriceInr: 220,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['vitamin-d', 'electrolytes', 'kft'],
    keywords: ['calcium', 'serum calcium', 'mineral', 'bone'],
    faqs: [
      {
        question: 'Why is Calcium often reviewed alongside Albumin or Vitamin D?',
        answer:
          'A substantial fraction of serum calcium binds to albumin, and vitamin D regulates dietary calcium absorption.',
      },
    ],
  },
  {
    id: 'crp',
    code: 'LC-BIO-003',
    kind: 'test',
    name: 'C-Reactive Protein',
    abbreviation: 'CRP',
    category: 'Clinical Biochemistry',
    generalPurpose:
      'Measures an acute-phase liver protein whose concentration rises in response to systemic inflammation.',
    whatItMeasures:
      'Quantifies serum C-Reactive Protein concentration.',
    specimenType: 'Venous serum',
    fastingStatus: 'Usually not required',
    preparationGuidance:
      'Fasting is generally not required. Inform your clinician about recent vigorous exercise or acute symptoms.',
    preparationChecklist: [
      'No dietary fasting required when tested independently.',
      'Stay normally hydrated.',
    ],
    illustrativePriceInr: 420,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['esr', 'cbc'],
    keywords: ['crp', 'c-reactive protein', 'inflammation', 'acute phase'],
    faqs: [
      {
        question: 'What is the difference between standard CRP and hs-CRP?',
        answer:
          'Both measure the same protein; high-sensitivity (hs-CRP) assays detect lower concentrations used in specialized cardiovascular assessments.',
      },
    ],
  },
  {
    id: 'urinalysis',
    code: 'LC-GEN-001',
    kind: 'test',
    name: 'Routine Urinalysis',
    abbreviation: 'CUE / Urine R/E',
    category: 'General Health Screening',
    generalPurpose:
      'Examines physical, chemical, and microscopic properties of urine for general metabolic and urinary screening.',
    whatItMeasures:
      'Assesses appearance, pH, specific gravity, chemical dipstick parameters (glucose, protein, ketones), and microscopic sediment where indicated.',
    specimenType: 'Clean-catch midstream urine (sterile container)',
    fastingStatus: 'Usually not required',
    preparationGuidance:
      'Collect a clean-catch midstream specimen in a sterile laboratory container. First-morning urine is often preferred unless advised otherwise.',
    preparationChecklist: [
      'Use only the sterile, dry collection container provided by the laboratory.',
      'Wash hands thoroughly and follow clean-catch midstream collection steps.',
      'Avoid collecting during menstruation unless advised otherwise by your clinician.',
      'Deliver or hand over the specimen promptly within the laboratory’s timeframe.',
    ],
    illustrativePriceInr: 180,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['kft', 'fbg'],
    keywords: ['urinalysis', 'urine routine', 'cue', 'urine test'],
    faqs: [
      {
        question: 'Why is a midstream sample recommended for Routine Urinalysis?',
        answer:
          'Allowing the initial urine stream to pass before collecting reduces contamination from external skin flora.',
      },
    ],
  },
  {
    id: 'iron-studies',
    code: 'LC-NUT-004',
    kind: 'test',
    name: 'Iron Studies Panel',
    abbreviation: 'IRON',
    category: 'Nutritional Markers',
    generalPurpose:
      'Evaluates circulating iron, iron-binding capacity, and transferrin saturation.',
    whatItMeasures:
      'Typically includes Serum Iron, Total Iron-Binding Capacity (TIBC), and Transferrin Saturation.',
    specimenType: 'Venous serum',
    fastingStatus: 'Usually 8–12 hrs fasting',
    preparationGuidance:
      'Morning fasting collection (8–12 hours, plain water allowed) is generally recommended because serum iron fluctuates with meals and time of day.',
    preparationChecklist: [
      'Schedule collection in the morning after an 8–12 hour fast if advised.',
      'Confirm with your clinician before pausing oral iron supplements.',
    ],
    illustrativePriceInr: 780,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['ferritin', 'hgb', 'cbc'],
    keywords: ['iron studies', 'serum iron', 'tibc', 'transferrin'],
    faqs: [
      {
        question: 'Why are iron studies commonly scheduled in the morning?',
        answer:
          'Serum iron concentrations naturally peak in the morning and decline later in the day, making morning timing helpful for consistency.',
      },
    ],
  },
  {
    id: 'uric-acid',
    code: 'LC-KID-004',
    kind: 'test',
    name: 'Serum Uric Acid',
    abbreviation: 'UA',
    category: 'Kidney Function',
    generalPurpose:
      'Measures circulating uric acid, a normal end-product of cellular purine metabolism.',
    whatItMeasures:
      'Quantifies serum uric acid concentration.',
    specimenType: 'Venous serum',
    fastingStatus: 'Confirm with laboratory',
    preparationGuidance:
      'Some laboratories advise a 4–8 hour fast and avoiding alcohol before testing. Confirm exact guidance locally.',
    preparationChecklist: [
      'Confirm fasting requirements with the laboratory.',
      'Maintain regular plain-water hydration.',
    ],
    illustrativePriceInr: 230,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['kft', 'creatinine', 'urea'],
    keywords: ['uric acid', 'purine', 'ua', 'metabolic'],
    faqs: [
      {
        question: 'Does diet shortly before testing influence uric acid?',
        answer:
          'Purine-rich meals and alcohol can cause short-term fluctuations, which is why laboratories may recommend brief fasting.',
      },
    ],
  },
];

export const HEALTH_PACKAGES: HealthPackage[] = [
  {
    id: 'essential-health-screening',
    code: 'LC-PKG-01',
    kind: 'package',
    name: 'Essential Health Screening',
    category: 'General Health Screening',
    generalPurpose:
      'Illustrative foundational bundle grouping common hematology, glycemic, lipid, hepatic, renal, and urinary screenings.',
    includedTestIds: ['cbc', 'fbg', 'lipid-profile', 'lft', 'kft', 'urinalysis'],
    specimenSummary: 'Venous blood (EDTA, Fluoride, Serum) & clean-catch urine',
    fastingStatus: 'Usually 8–12 hrs fasting',
    preparationGuidance:
      'Because this panel includes Fasting Blood Glucose and Lipid Profile, an 8–12 hour overnight fast with plain water permitted is generally advised. Confirm with the laboratory.',
    preparationChecklist: [
      'Fast for 8–12 hours prior to collection; plain water is permitted.',
      'Collect clean-catch midstream urine in a sterile laboratory container.',
      'Confirm regular medication timing with your clinician before fasting.',
    ],
    illustrativePriceInr: 1950,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['comprehensive-wellness-panel', 'thyroid-profile'],
    keywords: ['essential', 'basic health check', 'wellness', 'package', 'screening'],
    faqs: [
      {
        question: 'Is a health-screening package necessary for everyone?',
        answer:
          'No. Diagnostic packages are illustrative catalogue groupings; an individual’s appropriate tests should be decided in consultation with a qualified clinician.',
      },
    ],
  },
  {
    id: 'comprehensive-wellness-panel',
    code: 'LC-PKG-02',
    kind: 'package',
    name: 'Comprehensive Wellness Panel',
    category: 'General Health Screening',
    generalPurpose:
      'Expanded multi-system illustrative panel combining core metabolic, endocrine, and nutritional laboratory tests.',
    includedTestIds: [
      'cbc',
      'hba1c',
      'lipid-profile',
      'lft',
      'kft',
      'thyroid-profile',
      'vitamin-d',
      'vitamin-b12',
      'urinalysis',
    ],
    specimenSummary: 'Venous blood (EDTA, Serum) & clean-catch urine',
    fastingStatus: 'Usually 8–12 hrs fasting',
    preparationGuidance:
      'An 8–12 hour overnight fast (plain water allowed) is generally advised for lipid and nutritional consistency. Disclose biotin or thyroid medication timing as advised by your clinician.',
    preparationChecklist: [
      'Fast for 8–12 hours overnight with plain water allowed.',
      'Avoid alcohol for 24 hours prior to visit.',
      'Note any vitamin or biotin supplements for the laboratory intake record.',
      'Use a sterile container for the routine urine specimen.',
    ],
    illustrativePriceInr: 4250,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['essential-health-screening', 'nutritional-marker-panel'],
    keywords: ['comprehensive', 'full body', 'wellness', 'executive', 'package'],
    faqs: [
      {
        question: 'How is the number of included tests calculated?',
        answer:
          'Each listed component maps directly to an individual diagnostic test entry within the LabConnect catalogue.',
      },
    ],
  },
  {
    id: 'diabetes-monitoring-panel',
    code: 'LC-PKG-03',
    kind: 'package',
    name: 'Diabetes Monitoring Panel',
    category: 'Diabetes Monitoring',
    generalPurpose:
      'Illustrative glycemic and metabolic grouping combining short-term glucose, multi-month HbA1c, lipid, and renal assessments.',
    includedTestIds: ['fbg', 'hba1c', 'kft', 'lipid-profile', 'urinalysis'],
    specimenSummary: 'Venous blood (EDTA, Fluoride, Serum) & clean-catch urine',
    fastingStatus: 'Usually 8–12 hrs fasting',
    preparationGuidance:
      'Typically requires 8–12 hours of overnight fasting with plain water allowed. Confirm timing of prescribed glucose-lowering medications with your clinician prior to fasting.',
    preparationChecklist: [
      'Fast for 8–12 hours before collection; drink plain water normally.',
      'Confirm timing of morning insulin or oral diabetes medications with your clinician.',
      'Bring or prepare a clean-catch urine specimen in a sterile container.',
    ],
    illustrativePriceInr: 1850,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['fbg', 'hba1c', 'heart-health-laboratory-panel'],
    keywords: ['diabetes panel', 'sugar package', 'hba1c', 'glucose'],
    faqs: [
      {
        question: 'Why are kidney and lipid markers grouped alongside glucose tests?',
        answer:
          'Clinicians frequently monitor metabolic, cardiovascular, and renal parameters together as part of structured long-term care.',
      },
    ],
  },
  {
    id: 'thyroid-assessment-panel',
    code: 'LC-PKG-04',
    kind: 'package',
    name: 'Thyroid Assessment Panel',
    category: 'Thyroid Testing',
    generalPurpose:
      'Focused endocrine grouping evaluating pituitary TSH alongside free thyroid hormone fractions and basic hematology.',
    includedTestIds: ['tsh', 'free-t3', 'free-t4', 'cbc'],
    specimenSummary: 'Venous blood (EDTA & Serum)',
    fastingStatus: 'Usually not required',
    preparationGuidance:
      'Fasting is generally not required. Morning collection is commonly preferred; confirm thyroid medication timing and disclose biotin supplements.',
    preparationChecklist: [
      'Schedule morning collection when consistent follow-up is desired.',
      'Confirm with your clinician whether to take thyroid medication before or after collection.',
      'Report high-dose biotin supplements to the laboratory.',
    ],
    illustrativePriceInr: 1180,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['thyroid-profile', 'tsh'],
    keywords: ['thyroid package', 'tsh', 'ft3', 'ft4', 'endocrine'],
    faqs: [
      {
        question: 'Does this panel require fasting?',
        answer:
          'No fasting is typically necessary for TSH, Free T3, Free T4, or CBC when collected together without glucose or lipid tests.',
      },
    ],
  },
  {
    id: 'heart-health-laboratory-panel',
    code: 'LC-PKG-05',
    kind: 'package',
    name: 'Heart Health Laboratory Panel',
    category: 'Lipid Testing',
    generalPurpose:
      'Illustrative panel uniting lipid fractions, glycemic control, inflammatory marker CRP, and core serum electrolytes.',
    includedTestIds: ['lipid-profile', 'hba1c', 'crp', 'electrolytes'],
    specimenSummary: 'Venous blood (EDTA & Serum)',
    fastingStatus: 'Usually 8–12 hrs fasting',
    preparationGuidance:
      'An overnight fast of 9–12 hours (water allowed) is commonly requested for consistent triglyceride analysis. Confirm with your laboratory.',
    preparationChecklist: [
      'Fast 9–12 hours prior to collection if advised by the laboratory.',
      'Avoid alcohol for 24 hours before collection.',
      'Avoid intense physical exertion immediately before the blood draw.',
    ],
    illustrativePriceInr: 1790,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['lipid-profile', 'crp', 'diabetes-monitoring-panel'],
    keywords: ['heart health', 'cardiac laboratory', 'lipid', 'crp', 'cholesterol'],
    faqs: [
      {
        question: 'Does this laboratory panel replace a cardiology consultation or ECG?',
        answer:
          'No. Laboratory blood tests provide biochemical information only and do not replace clinical examination, ECG, or imaging ordered by a physician.',
      },
    ],
  },
  {
    id: 'nutritional-marker-panel',
    code: 'LC-PKG-06',
    kind: 'package',
    name: 'Nutritional Marker Panel',
    category: 'Nutritional Markers',
    generalPurpose:
      'Illustrative micronutrient grouping covering Vitamin D, Vitamin B12, iron storage (Ferritin), Calcium, and Hemoglobin.',
    includedTestIds: ['vitamin-d', 'vitamin-b12', 'ferritin', 'calcium', 'hgb'],
    specimenSummary: 'Venous blood (EDTA & Serum)',
    fastingStatus: 'Confirm with laboratory',
    preparationGuidance:
      'An overnight or 6–8 hour fast in the morning is frequently suggested for consistent B12 and ferritin readings. Confirm supplement pauses with your clinician.',
    preparationChecklist: [
      'Confirm morning fasting preference with your collecting laboratory.',
      'Share recent vitamin, mineral, or iron supplement intake with your clinician.',
      'Maintain normal plain-water hydration.',
    ],
    illustrativePriceInr: 2590,
    collectionPreferences: ['Home Collection', 'Collection Center'],
    relatedTestIds: ['vitamin-d', 'vitamin-b12', 'ferritin', 'iron-studies'],
    keywords: ['nutrition', 'vitamin panel', 'b12', 'vitamin d', 'ferritin', 'calcium'],
    faqs: [
      {
        question: 'Should supplements be stopped before nutritional testing?',
        answer:
          'Never stop prescribed supplements without consulting your clinician; ask them whether temporary timing adjustments are helpful for accurate baseline interpretation.',
      },
    ],
  },
];

export const ALL_CATALOGUE_ITEMS: CatalogueItem[] = [
  ...DIAGNOSTIC_TESTS,
  ...HEALTH_PACKAGES,
];

export function getCatalogueItemById(id: string | undefined): CatalogueItem | undefined {
  if (!id) return undefined;
  return ALL_CATALOGUE_ITEMS.find((item) => item.id === id);
}

export function getTestById(id: string): DiagnosticTest | undefined {
  return DIAGNOSTIC_TESTS.find((t) => t.id === id);
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
