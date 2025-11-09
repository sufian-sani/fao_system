// src/data/reportData.js
export const patientInfoRows = [
  { label1: 'ID', value1: 'ABC1111111111', label2: 'Sample Type', value2: 'Wound swab' },
  { label1: 'Name', value1: 'MR. XXXXX', label2: 'Sample No', value2: 'ABC111111111' },
  { label1: 'Age / Gender', value1: 'XX Y/ MALE', label2: 'Location', value2: 'Laboratory' },
  { label1: 'Contact No', value1: '8801XXXXXXXX', label2: 'Collected On', value2: 'dd/m/yyyy X:XX' },
  { label1: 'Address', value1: 'XXXXX, Dhaka,', label2: 'Received On', value2: 'dd/m/yyyy X:XX' },
  { label1: 'Referred By', value1: 'Dr. XXXXXX', label2: 'Reported On', value2: 'dd/m/yyyy X:XX' },
  { label1: '', value1: '', label2: 'Institute Name', value2: 'Int. name' },
  { label1: 'Test Requested', value1: 'Wound Swab', label2: '', value2: '' },
];

export const testInfoRows = [
  { label: 'Test Name', value: 'Wound Swab for C/S' },
  { label: 'Incub Period', value: '72 hrs' },
];

export const organisms = [
  {
    sl: 1,
    organism: 'Escherichia coli',
    condition: 'Isolated in aerobic and microaerophilic condition at 37 degrees C',
    growth: '',
  },
  {
    sl: 2,
    organism: 'Candida spp.',
    condition: 'Isolated in aerobic and microaerophilic condition at 37 degrees C',
    growth: '',
  },
];

export const antibioticsPage1 = [
  { name: 'Amikacin', sensitivity: 'S' },
  { name: 'Amoxicillin/Clavulanic acid', sensitivity: 'S' },
  { name: 'Cefepime', sensitivity: 'R' },
  { name: 'Aztreonam', sensitivity: 'S' },
  { name: 'Ceftriaxone', sensitivity: 'R' },
  { name: 'Cefuroxime', sensitivity: 'R' },
  { name: 'Cefixime', sensitivity: 'R' },
  { name: 'Ciprofloxacin', sensitivity: 'R' },
  { name: 'Co-Trimoxazole', sensitivity: 'R' },
  { name: 'Imipenem', sensitivity: 'S' },
];

export const antibioticsPage2 = [
  { name: 'Meropenem', sensitivity: 'S' },
  { name: 'Gentamicin', sensitivity: 'S' },
  { name: 'Netilmicin', sensitivity: 'S' },
  { name: 'Ceftazidime', sensitivity: 'R' },
];
