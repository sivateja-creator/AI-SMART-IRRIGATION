export const futureScopeItems = [
  {
    id: 1,
    title: 'OpenWeatherMap API & Rain Forecasting',
    category: 'Meteorological AI',
    description: 'Integrate real-time cloud weather forecasts to preemptively delay irrigation cycles if precipitation is predicted within the next 4–6 hours, maximizing water conservation.',
    iconName: 'CloudRain',
    readiness: 'High (API Ready)'
  },
  {
    id: 2,
    title: 'Multi-Crop Agronomic Profiles',
    category: 'Crop Intelligence',
    description: 'Support selectable crop models (Paddy, Tomato, Cotton, Orchards, Succulents) with custom Field Capacity, Wilting Point, and Stage-Specific Growth coefficients.',
    iconName: 'Sprout',
    readiness: 'Medium (Agronomy Rules)'
  },
  {
    id: 3,
    title: 'Solar PV & Li-Ion Battery Power Module',
    category: 'Renewable Hardware',
    description: 'Incorporate a 6V 3W solar panel with TP4056 charge controller and 18650 Li-ion battery for completely autonomous off-grid agricultural field deployment.',
    iconName: 'Sun',
    readiness: 'Medium (Circuit Designed)'
  },
  {
    id: 4,
    title: 'LoRa / ESP-NOW Multi-Node Mesh Network',
    category: 'Wireless Scalability',
    description: 'Scale from a single pot prototype to multi-acre coverage using low-power 868/915MHz LoRa mesh nodes reporting back to a single central ESP32 gateway.',
    iconName: 'Radio',
    readiness: 'High (ESP-NOW Compatible)'
  },
  {
    id: 5,
    title: 'Computer Vision Plant Disease Scanner',
    category: 'Edge Vision AI',
    description: 'Connect an ESP32-CAM module running quantized MobileNetV2 to capture leaf imagery and detect early chlorosis, fungal blight, and pest infestation.',
    iconName: 'Camera',
    readiness: 'Research Phase'
  },
  {
    id: 6,
    title: 'Cloud Telemetry & Mobile PWA App',
    category: 'Cloud & Mobile',
    description: 'Deploy AWS IoT Core / Firebase backend with Progressive Web App (PWA) push notifications alerting farmers to reservoir empty states or critical moisture stress.',
    iconName: 'Smartphone',
    readiness: 'High (REST/MQTT Hooks Ready)'
  },
  {
    id: 7,
    title: 'Fertigation & NPK Soil Nutrient Dosing',
    category: 'Nutrient Automation',
    description: 'Expand the single pump relay into a 3-channel peristaltic dosing system to inject liquid N-P-K fertilizer based on electrical conductivity (EC) sensors.',
    iconName: 'FlaskConical',
    readiness: 'Conceptual'
  },
  {
    id: 8,
    title: 'Edge TinyML On-Chip Inference (TensorFlow Lite Micro)',
    category: 'Embedded AI',
    description: 'Quantize and flash the Random Forest / Neural Network model directly onto ESP32 flash memory for zero-cloud sub-millisecond offline inference.',
    iconName: 'Cpu',
    readiness: 'High (C++ Header Ready)'
  }
];
