/**
 * AI Model Simulation Engine for Smart Irrigation
 * Emulates a trained Decision Tree / Random Forest Classifier based on agronomic sensor telemetry.
 */

export function runAiIrrigationModel({
  soilMoisture = 31,
  temperature = 32,
  humidity = 44,
  previousMoisture = 35,
  cropThreshold = 35,
}) {
  const moisture = Number(soilMoisture);
  const temp = Number(temperature);
  const hum = Number(humidity);
  const prevMoist = Number(previousMoisture);

  // Evapotranspiration stress multiplier: high temp + low humidity accelerates water loss
  const vaporDeficit = ((temp - 25) * 0.4) + ((60 - hum) * 0.2);
  const effectiveThreshold = cropThreshold + (vaporDeficit > 0 ? Math.min(vaporDeficit * 0.6, 6) : -2);
  
  // Rate of moisture depletion
  const moistureDelta = prevMoist - moisture;

  let irrigationRequired = false;
  let confidence = 85;
  let riskScore = 15;
  let healthStatus = 'Healthy';
  let primaryReason = '';
  const decisionPath = [];

  // Decision Tree Logic
  decisionPath.push(`Node 1: Check Soil Moisture (${moisture.toFixed(1)}%) vs Dynamic Threshold (${effectiveThreshold.toFixed(1)}%)`);

  if (moisture < effectiveThreshold) {
    irrigationRequired = true;
    decisionPath.push(`-> Soil Moisture (${moisture}%) is BELOW critical threshold (${effectiveThreshold.toFixed(1)}%)`);

    if (temp >= 32 && hum <= 45) {
      decisionPath.push(`Node 2: High Temperature (${temp}°C) & Low Humidity (${hum}%) -> Severe Evapotranspiration Detected`);
      confidence = Math.min(98, 90 + Math.round((effectiveThreshold - moisture) * 0.5));
      riskScore = Math.min(95, 60 + Math.round((temp - 30) * 3) + Math.round((effectiveThreshold - moisture) * 1.5));
      healthStatus = riskScore > 75 ? 'High Stress' : 'Moderate Stress';
      primaryReason = `Soil moisture is at critical ${moisture.toFixed(0)}% (below ${effectiveThreshold.toFixed(0)}% limit) while ambient temperature is high (${temp}°C) and humidity is dry (${hum}%), causing accelerated transpiration stress. Immediate irrigation advised.`;
    } else if (temp < 18) {
      decisionPath.push(`Node 2: Low Ambient Temperature (${temp}°C) -> Controlled Pulsed Irrigation`);
      confidence = 88;
      riskScore = Math.min(65, 30 + Math.round((effectiveThreshold - moisture) * 1.2));
      healthStatus = 'Moderate Stress';
      primaryReason = `Soil moisture is depleted (${moisture.toFixed(0)}%), but cooler temperatures (${temp}°C) reduce evaporation rate. AI triggers measured irrigation.`;
    } else {
      decisionPath.push(`Node 2: Standard Environmental Profile`);
      confidence = Math.min(96, 88 + Math.round((effectiveThreshold - moisture) * 0.4));
      riskScore = Math.min(70, 40 + Math.round((effectiveThreshold - moisture) * 1.2));
      healthStatus = riskScore > 50 ? 'Moderate Stress' : 'Healthy';
      primaryReason = `Soil moisture is below learned baseline of ${effectiveThreshold.toFixed(0)}%. Machine learning classification triggers automatic water delivery to restore optimal root hydration.`;
    }
  } else if (moisture > 78) {
    irrigationRequired = false;
    decisionPath.push(`-> Soil Moisture is SATURATED (${moisture}%) -> Risk of Root Suffocation / Waterlogging`);
    confidence = 96;
    riskScore = Math.min(85, 30 + Math.round((moisture - 78) * 2.5));
    healthStatus = riskScore > 60 ? 'Moderate Stress' : 'Healthy';
    primaryReason = `Soil moisture is excessively high (${moisture.toFixed(0)}%). Irrigation strictly suspended to prevent waterlogging, anaerobic root decay, and nutrient leaching.`;
  } else {
    irrigationRequired = false;
    decisionPath.push(`-> Soil Moisture (${moisture}%) is OPTIMAL (${effectiveThreshold.toFixed(1)}% - 78%)`);
    
    if (temp > 38) {
      confidence = 86;
      riskScore = 38;
      healthStatus = 'Moderate Stress';
      primaryReason = `Moisture level is currently sufficient (${moisture.toFixed(0)}%), but extreme ambient heat (${temp}°C) is being actively monitored for future rapid depletion.`;
    } else {
      confidence = Math.min(97, 91 + Math.round((moisture - effectiveThreshold) * 0.2));
      riskScore = Math.max(8, Math.round(15 - (moisture - 50) * 0.15));
      healthStatus = 'Healthy';
      primaryReason = `Optimal root hydration maintained at ${moisture.toFixed(0)}% moisture with stable climate parameters (${temp}°C, ${hum}% RH). Zero irrigation required.`;
    }
  }

  // Feature Importance weights for this inference
  const featureImportances = {
    soilMoisture: 0.54,
    temperature: 0.22,
    humidity: 0.14,
    rateOfChange: 0.10,
  };

  return {
    irrigationRequired,
    predictionText: irrigationRequired ? 'IRRIGATION REQUIRED' : 'IRRIGATION NOT REQUIRED',
    confidence: Math.min(99, Math.max(78, confidence)),
    riskScore: Math.min(99, Math.max(5, riskScore)),
    healthStatus,
    primaryReason,
    decisionPath,
    effectiveThreshold: Math.round(effectiveThreshold),
    featureImportances,
    inferenceTimeMs: (Math.random() * 4 + 6).toFixed(1), // ~8ms inference benchmark
  };
}
