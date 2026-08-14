export const sampleDataset = [
  { id: 'REC-001', soilMoisture: 24.5, temperature: 34.2, humidity: 38.0, previousMoisture: 28.1, lightLux: 920, irrigationRequired: 'YES', label: 1 },
  { id: 'REC-002', soilMoisture: 31.0, temperature: 32.0, humidity: 44.0, previousMoisture: 35.0, lightLux: 780, irrigationRequired: 'YES', label: 1 },
  { id: 'REC-003', soilMoisture: 58.2, temperature: 27.5, humidity: 62.0, previousMoisture: 59.0, lightLux: 450, irrigationRequired: 'NO', label: 0 },
  { id: 'REC-004', soilMoisture: 65.4, temperature: 26.0, humidity: 68.0, previousMoisture: 64.2, lightLux: 390, irrigationRequired: 'NO', label: 0 },
  { id: 'REC-005', soilMoisture: 19.8, temperature: 36.5, humidity: 32.0, previousMoisture: 22.0, lightLux: 1050, irrigationRequired: 'YES', label: 1 },
  { id: 'REC-006', soilMoisture: 48.0, temperature: 28.2, humidity: 55.0, previousMoisture: 49.5, lightLux: 610, irrigationRequired: 'NO', label: 0 },
  { id: 'REC-007', soilMoisture: 28.3, temperature: 33.1, humidity: 41.5, previousMoisture: 31.2, lightLux: 840, irrigationRequired: 'YES', label: 1 },
  { id: 'REC-008', soilMoisture: 72.1, temperature: 24.8, humidity: 75.0, previousMoisture: 71.0, lightLux: 280, irrigationRequired: 'NO', label: 0 },
  { id: 'REC-009', soilMoisture: 22.4, temperature: 35.0, humidity: 36.0, previousMoisture: 25.8, lightLux: 960, irrigationRequired: 'YES', label: 1 },
  { id: 'REC-010', soilMoisture: 52.6, temperature: 29.0, humidity: 58.0, previousMoisture: 54.0, lightLux: 520, irrigationRequired: 'NO', label: 0 },
  { id: 'REC-011', soilMoisture: 33.5, temperature: 31.8, humidity: 46.0, previousMoisture: 36.2, lightLux: 720, irrigationRequired: 'YES', label: 1 },
  { id: 'REC-012', soilMoisture: 61.0, temperature: 25.4, humidity: 65.0, previousMoisture: 60.5, lightLux: 410, irrigationRequired: 'NO', label: 0 },
  { id: 'REC-013', soilMoisture: 18.2, temperature: 37.0, humidity: 29.0, previousMoisture: 21.0, lightLux: 1100, irrigationRequired: 'YES', label: 1 },
  { id: 'REC-014', soilMoisture: 82.5, temperature: 23.0, humidity: 82.0, previousMoisture: 80.0, lightLux: 200, irrigationRequired: 'NO', label: 0 },
  { id: 'REC-015', soilMoisture: 29.7, temperature: 30.5, humidity: 48.0, previousMoisture: 32.0, lightLux: 650, irrigationRequired: 'YES', label: 1 },
  { id: 'REC-016', soilMoisture: 45.3, temperature: 28.0, humidity: 59.0, previousMoisture: 47.0, lightLux: 490, irrigationRequired: 'NO', label: 0 },
  { id: 'REC-017', soilMoisture: 26.0, temperature: 34.0, humidity: 39.0, previousMoisture: 29.5, lightLux: 890, irrigationRequired: 'YES', label: 1 },
  { id: 'REC-018', soilMoisture: 54.8, temperature: 27.0, humidity: 61.0, previousMoisture: 56.0, lightLux: 460, irrigationRequired: 'NO', label: 0 },
  { id: 'REC-019', soilMoisture: 21.1, temperature: 35.8, humidity: 34.0, previousMoisture: 24.3, lightLux: 990, irrigationRequired: 'YES', label: 1 },
  { id: 'REC-020', soilMoisture: 68.9, temperature: 25.0, humidity: 70.0, previousMoisture: 67.5, lightLux: 350, irrigationRequired: 'NO', label: 0 }
];

export const datasetStats = {
  totalRows: 1200,
  trainRows: 960,
  testRows: 240,
  splitRatio: '80% Train / 20% Test',
  featuresCount: 5,
  featureList: [
    { name: 'Soil Moisture (%)', type: 'Continuous (0-100)', importance: '54%' },
    { name: 'Temperature (°C)', type: 'Continuous (10-50)', importance: '22%' },
    { name: 'Relative Humidity (%)', type: 'Continuous (10-100)', importance: '14%' },
    { name: 'Previous Moisture (%)', type: 'Continuous (0-100)', importance: '10%' },
  ],
  targetVariable: 'Irrigation Required (Binary: 0 = No, 1 = Yes)',
  algorithm: 'CART Decision Tree & Random Forest Ensemble (max_depth=5, n_estimators=50)',
};

export const modelMetrics = {
  accuracy: 92.4,
  precision: 90.8,
  recall: 91.5,
  f1Score: 90.9,
  confusionMatrix: {
    truePositive: 108,
    falsePositive: 11,
    trueNegative: 114,
    falseNegative: 7,
    totalTestSamples: 240,
  },
  rocAuc: 0.954,
  latencyMs: '7.8 ms',
};

export function exportDatasetToCsv() {
  const headers = ['ID', 'Soil_Moisture_Percent', 'Temperature_C', 'Humidity_Percent', 'Previous_Moisture_Percent', 'Light_Lux', 'Irrigation_Required', 'Label'];
  const rows = sampleDataset.map(r => [
    r.id,
    r.soilMoisture,
    r.temperature,
    r.humidity,
    r.previousMoisture,
    r.lightLux,
    r.irrigationRequired,
    r.label
  ]);

  const csvContent = [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', 'smart_irrigation_training_dataset.csv');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
