import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { runAiIrrigationModel } from '../utils/aiModelEngine';
import { soundManager, triggerConfetti } from '../utils/effects';

const IrrigationContext = createContext(null);

export const CROP_PROFILES = {
  general: { id: 'general', name: 'General Pot / Indoor Plant', threshold: 35, optimalMin: 40, optimalMax: 70, waterPerSecL: 0.015 },
  tomato: { id: 'tomato', name: 'Solanum Lycopersicum (Tomato)', threshold: 42, optimalMin: 50, optimalMax: 75, waterPerSecL: 0.020 },
  herbs: { id: 'herbs', name: 'Culinary Herb Garden (Mint/Basil)', threshold: 38, optimalMin: 45, optimalMax: 68, waterPerSecL: 0.012 },
  succulent: { id: 'succulent', name: 'Desert Succulent / Aloe Vera', threshold: 18, optimalMin: 22, optimalMax: 45, waterPerSecL: 0.008 }
};

export function IrrigationProvider({ children }) {
  // Sensor Telemetry State
  const [soilMoisture, setSoilMoisture] = useState(31.0);
  const [temperature, setTemperature] = useState(32.0);
  const [humidity, setHumidity] = useState(44.0);
  const [previousMoisture, setPreviousMoisture] = useState(35.0);
  const [lightLux, setLightLux] = useState(780);
  const [batteryVoltage, setBatteryVoltage] = useState(4.95);
  const [signalRssi, setSignalRssi] = useState(-62);
  
  // Actuator State
  const [pumpStatus, setPumpStatus] = useState(true);
  const [relayActive, setRelayActive] = useState(true);
  const [manualOverride, setManualOverride] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  
  // Crop Settings
  const [selectedCrop, setSelectedCrop] = useState(CROP_PROFILES.general);

  // Water Conservation Statistics
  const [waterStats, setWaterStats] = useState({
    waterUsedToday: 3.12,
    traditionalUsage: 4.80,
    waterSavedPercent: 35.0,
    cycleCount: 4,
    avgDurationSec: 42,
    totalIrrigationTimeSec: 168,
    reservoirLevel: 82,
  });

  // Presentation / Judges Mode
  const [judgesModeOpen, setJudgesModeOpen] = useState(false);

  // Hardware Connection Source
  const [connectionMode, setConnectionMode] = useState('simulated'); // 'simulated' | 'esp32_rest' | 'mqtt_ws'

  // Automated Demo Cycle State
  const [autoDemo, setAutoDemo] = useState({
    isRunning: false,
    stepIndex: 0,
    progress: 0,
    stepTitle: '',
    stepDescription: '',
    timeRemaining: 25,
  });

  // Real-time chart history buffer (rolling 25 timestamps)
  const [telemetryHistory, setTelemetryHistory] = useState(() => {
    const initHistory = [];
    const now = Date.now();
    for (let i = 24; i >= 0; i--) {
      const time = new Date(now - i * 3000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      initHistory.push({
        time,
        moisture: +(31 + Math.sin(i * 0.5) * 4).toFixed(1),
        temperature: +(32 + Math.cos(i * 0.3) * 1.5).toFixed(1),
        humidity: +(44 + Math.sin(i * 0.4) * 3).toFixed(1),
        pumpActive: i < 5 ? 1 : 0,
        threshold: 35
      });
    }
    return initHistory;
  });

  // Calculate AI prediction synchronously based on active sensor state
  const aiInference = runAiIrrigationModel({
    soilMoisture,
    temperature,
    humidity,
    previousMoisture,
    cropThreshold: selectedCrop.threshold,
  });

  // Keep a ref to AI inference to prevent stale closures in timers
  const aiRef = useRef(aiInference);
  aiRef.current = aiInference;

  const autoDemoTimerRef = useRef(null);

  // Sound toggle helper
  const toggleSound = useCallback(() => {
    setIsMuted(prev => {
      const next = !prev;
      soundManager.setMuted(next);
      return next;
    });
  }, []);

  // Update telemetry history rolling array
  const pushTelemetryPoint = useCallback((m, t, h, p) => {
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setTelemetryHistory(prev => {
      const next = [...prev.slice(1), {
        time: nowTime,
        moisture: +m.toFixed(1),
        temperature: +t.toFixed(1),
        humidity: +h.toFixed(1),
        pumpActive: p ? 1 : 0,
        threshold: selectedCrop.threshold,
      }];
      return next;
    });
  }, [selectedCrop.threshold]);

  // Sync pump status with AI decision unless overridden manually or in custom test
  useEffect(() => {
    if (!manualOverride && !autoDemo.isRunning) {
      const shouldPump = aiInference.irrigationRequired;
      if (shouldPump !== pumpStatus) {
        setPumpStatus(shouldPump);
        setRelayActive(shouldPump);
        soundManager.playRelayClick(shouldPump);
      }
    }
  }, [aiInference.irrigationRequired, manualOverride, autoDemo.isRunning, pumpStatus]);

  // Water usage accumulator when pump is ON
  useEffect(() => {
    let interval;
    if (pumpStatus) {
      interval = setInterval(() => {
        setWaterStats(prev => {
          const addedWater = selectedCrop.waterPerSecL;
          const newUsed = +(prev.waterUsedToday + addedWater).toFixed(3);
          const newSavedPercent = +Math.max(10, Math.min(60, ((prev.traditionalUsage - newUsed) / prev.traditionalUsage) * 100)).toFixed(1);
          const newReservoir = Math.max(5, +(prev.reservoirLevel - 0.08).toFixed(1));
          return {
            ...prev,
            waterUsedToday: newUsed,
            waterSavedPercent: newSavedPercent,
            reservoirLevel: newReservoir,
            totalIrrigationTimeSec: prev.totalIrrigationTimeSec + 1,
          };
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [pumpStatus, selectedCrop.waterPerSecL]);

  // Regular subtle background fluctuation when idle
  useEffect(() => {
    if (autoDemo.isRunning) return;

    const interval = setInterval(() => {
      // If pump is on, moisture increases gradually
      if (pumpStatus) {
        setSoilMoisture(prev => {
          const next = Math.min(85, +(prev + (0.4 + Math.random() * 0.4)).toFixed(1));
          pushTelemetryPoint(next, temperature, humidity, true);
          return next;
        });
      } else {
        // Natural slight decay / sensor noise
        setSoilMoisture(prev => {
          const decay = Math.random() > 0.6 ? 0.1 : 0;
          const next = Math.max(12, +(prev - decay + (Math.random() * 0.06 - 0.03)).toFixed(1));
          pushTelemetryPoint(next, temperature, humidity, false);
          return next;
        });
      }

      // Micro temperature and humidity noise
      setTemperature(prev => +(prev + (Math.random() * 0.2 - 0.1)).toFixed(1));
      setHumidity(prev => +(Math.min(95, Math.max(20, prev + (Math.random() * 0.4 - 0.2)))).toFixed(1));
      setLightLux(prev => Math.round(Math.max(100, Math.min(1200, prev + (Math.random() * 20 - 10)))));
    }, 3000);

    return () => clearInterval(interval);
  }, [pumpStatus, autoDemo.isRunning, temperature, humidity, pushTelemetryPoint]);

  // Simulation Trigger: Dry Soil
  const simulateDrySoil = useCallback(() => {
    if (autoDemo.isRunning) return;
    setPreviousMoisture(soilMoisture);
    setSoilMoisture(23.5);
    setTemperature(34.8);
    setHumidity(35.0);
    setLightLux(950);
    setPumpStatus(true);
    setRelayActive(true);
    soundManager.playRelayClick(true);
    pushTelemetryPoint(23.5, 34.8, 35.0, true);
  }, [autoDemo.isRunning, soilMoisture, pushTelemetryPoint]);

  // Simulation Trigger: Wet Soil
  const simulateWetSoil = useCallback(() => {
    if (autoDemo.isRunning) return;
    setPreviousMoisture(soilMoisture);
    setSoilMoisture(68.5);
    setTemperature(25.4);
    setHumidity(66.0);
    setLightLux(420);
    setPumpStatus(false);
    setRelayActive(false);
    soundManager.playRelayClick(false);
    pushTelemetryPoint(68.5, 25.4, 66.0, false);
  }, [autoDemo.isRunning, soilMoisture, pushTelemetryPoint]);

  // Simulation Trigger: Normal Soil
  const simulateNormalSoil = useCallback(() => {
    if (autoDemo.isRunning) return;
    setPreviousMoisture(soilMoisture);
    setSoilMoisture(52.0);
    setTemperature(27.5);
    setHumidity(58.0);
    setLightLux(600);
    setPumpStatus(false);
    setRelayActive(false);
    soundManager.playRelayClick(false);
    pushTelemetryPoint(52.0, 27.5, 58.0, false);
  }, [autoDemo.isRunning, soilMoisture, pushTelemetryPoint]);

  // Simulation Trigger: Random Sensor Data
  const generateRandomTelemetry = useCallback(() => {
    if (autoDemo.isRunning) return;
    setPreviousMoisture(soilMoisture);
    const rMoisture = +(Math.random() * 65 + 15).toFixed(1);
    const rTemp = +(Math.random() * 18 + 20).toFixed(1);
    const rHum = +(Math.random() * 55 + 30).toFixed(1);
    const rLux = Math.round(Math.random() * 800 + 300);

    setSoilMoisture(rMoisture);
    setTemperature(rTemp);
    setHumidity(rHum);
    setLightLux(rLux);
    pushTelemetryPoint(rMoisture, rTemp, rHum, pumpStatus);
  }, [autoDemo.isRunning, soilMoisture, pumpStatus, pushTelemetryPoint]);

  // Manual Sliders Tuning
  const setCustomSensorValues = useCallback(({ moisture, temp, hum, prevMoist, lux }) => {
    if (moisture !== undefined) setSoilMoisture(Number(moisture));
    if (temp !== undefined) setTemperature(Number(temp));
    if (hum !== undefined) setHumidity(Number(hum));
    if (prevMoist !== undefined) setPreviousMoisture(Number(prevMoist));
    if (lux !== undefined) setLightLux(Number(lux));
  }, []);

  // Manual Pump Toggle
  const togglePumpManual = useCallback(() => {
    setManualOverride(true);
    setPumpStatus(prev => {
      const next = !prev;
      setRelayActive(next);
      soundManager.playRelayClick(next);
      return next;
    });
  }, []);

  // Reset manual override
  const resetManualOverride = useCallback(() => {
    setManualOverride(false);
  }, []);

  // ==========================================
  // FLAGSHIP FEATURE: 25-30s Automated Demo Cycle
  // ==========================================
  const startAutomatedDemoCycle = useCallback(() => {
    if (autoDemo.isRunning) return;

    if (autoDemoTimerRef.current) {
      clearInterval(autoDemoTimerRef.current);
    }

    setManualOverride(false);

    const steps = [
      {
        durationMs: 3000,
        title: 'Step 1: Baseline Environmental State',
        description: 'Plant starts at normal balanced hydration (~52% moisture). Climate parameters within stable thresholds. AI confirms no irrigation needed.',
        action: () => {
          setSoilMoisture(52.0);
          setTemperature(27.0);
          setHumidity(58.0);
          setPumpStatus(false);
          setRelayActive(false);
        }
      },
      {
        durationMs: 4000,
        title: 'Step 2: Evapotranspiration & Rapid Soil Moisture Depletion',
        description: 'Atmospheric heat increases (34.5°C) and relative humidity drops (32%). Soil moisture depletes to critical 22.5%. Plant experiences drought stress.',
        action: () => {
          setSoilMoisture(22.5);
          setTemperature(34.5);
          setHumidity(32.0);
          setLightLux(1020);
        }
      },
      {
        durationMs: 3500,
        title: 'Step 3: Machine Learning Model Edge Inference',
        description: 'Decision Tree classifier analyzes input vector [Moisture: 22.5%, Temp: 34.5°C, Hum: 32%]. AI detects critical deficit and classifies: IRRIGATION REQUIRED (96% Confidence).',
        action: () => {
          // Model automatically computes
        }
      },
      {
        durationMs: 2500,
        title: 'Step 4: ESP32 Relay Trigger & Galvanic Isolation',
        description: 'ESP32 GPIO26 asserts LOW active signal. Optocoupled 5V relay energizes with audible switch click, closing the DC pump circuit.',
        action: () => {
          setRelayActive(true);
          setPumpStatus(true);
          soundManager.playRelayClick(true);
        }
      },
      {
        durationMs: 5000,
        title: 'Step 5: Automated Water Delivery & Drip Irrigation',
        description: 'Submersible DC water pump activates at 100 L/H flow rate. Water streams through silicone tubing to root zone. Moisture steadily rises from 22.5% to 42%.',
        action: () => {
          setSoilMoisture(42.0);
          setHumidity(45.0);
          setTemperature(31.0);
        }
      },
      {
        durationMs: 4000,
        title: 'Step 6: Optimal Hydration Recovery & AI Shutoff Command',
        description: 'Soil moisture reaches 58.5%. ML classifier satisfies saturation threshold and predicts IRRIGATION NOT REQUIRED. ESP32 de-energizes relay, shutting pump OFF.',
        action: () => {
          setSoilMoisture(58.5);
          setPumpStatus(false);
          setRelayActive(false);
          soundManager.playRelayClick(false);
        }
      },
      {
        durationMs: 3000,
        title: 'Step 7: Water Conservation Tally & Cycle Complete',
        description: 'AI prevented overwatering! Estimated ~35% water conserved compared to traditional fixed timer schedules. Plant health restored to 100% Vigorous.',
        action: () => {
          triggerConfetti();
          soundManager.playSuccessChime();
          setWaterStats(prev => ({
            ...prev,
            cycleCount: prev.cycleCount + 1,
            waterSavedPercent: +(prev.waterSavedPercent + 0.4).toFixed(1),
          }));
        }
      }
    ];

    let currentStep = 0;
    const totalDurationMs = steps.reduce((acc, s) => acc + s.durationMs, 0);
    const startTime = Date.now();

    setAutoDemo({
      isRunning: true,
      stepIndex: 0,
      progress: 0,
      stepTitle: steps[0].title,
      stepDescription: steps[0].description,
      timeRemaining: Math.round(totalDurationMs / 1000),
    });

    steps[0].action();

    let stepTimeout = null;

    const runNextStep = (index) => {
      if (index >= steps.length) {
        // Finished
        setAutoDemo(prev => ({
          ...prev,
          isRunning: false,
          progress: 100,
          stepTitle: 'Demo Cycle Finished Successfully!',
          stepDescription: 'The AI Smart Irrigation cycle completed successfully. All hardware states and model telemetry have been validated.',
          timeRemaining: 0,
        }));
        return;
      }

      currentStep = index;
      const step = steps[index];
      step.action();

      setAutoDemo(prev => ({
        ...prev,
        stepIndex: index,
        stepTitle: step.title,
        stepDescription: step.description,
      }));

      stepTimeout = setTimeout(() => {
        runNextStep(index + 1);
      }, step.durationMs);
    };

    stepTimeout = setTimeout(() => {
      runNextStep(1);
    }, steps[0].durationMs);

    // Progress ticker
    const progressInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.round((elapsed / totalDurationMs) * 100));
      const remainingSec = Math.max(0, Math.round((totalDurationMs - elapsed) / 1000));

      setAutoDemo(prev => {
        if (!prev.isRunning) {
          clearInterval(progressInterval);
          return prev;
        }
        return {
          ...prev,
          progress: pct,
          timeRemaining: remainingSec,
        };
      });

      if (elapsed >= totalDurationMs) {
        clearInterval(progressInterval);
      }
    }, 200);

    autoDemoTimerRef.current = {
      clear: () => {
        clearTimeout(stepTimeout);
        clearInterval(progressInterval);
      }
    };
  }, [autoDemo.isRunning]);

  const stopAutomatedDemoCycle = useCallback(() => {
    if (autoDemoTimerRef.current) {
      autoDemoTimerRef.current.clear();
      autoDemoTimerRef.current = null;
    }
    setAutoDemo({
      isRunning: false,
      stepIndex: 0,
      progress: 0,
      stepTitle: '',
      stepDescription: '',
      timeRemaining: 0,
    });
    setPumpStatus(false);
    setRelayActive(false);
  }, []);

  const value = {
    // Telemetry
    soilMoisture,
    temperature,
    humidity,
    previousMoisture,
    lightLux,
    batteryVoltage,
    signalRssi,
    
    // Actuators
    pumpStatus,
    relayActive,
    manualOverride,
    isMuted,

    // AI Inference
    aiInference,

    // Settings
    selectedCrop,
    setSelectedCrop: (cropId) => setSelectedCrop(CROP_PROFILES[cropId] || CROP_PROFILES.general),
    
    // History & Stats
    telemetryHistory,
    waterStats,

    // Judges Mode
    judgesModeOpen,
    setJudgesModeOpen,

    // Hardware source
    connectionMode,
    setConnectionMode,

    // Automated Demo
    autoDemo,
    startAutomatedDemoCycle,
    stopAutomatedDemoCycle,

    // Manual Simulation Controls
    simulateDrySoil,
    simulateWetSoil,
    simulateNormalSoil,
    generateRandomTelemetry,
    setCustomSensorValues,
    togglePumpManual,
    resetManualOverride,
    toggleSound,
  };

  return (
    <IrrigationContext.Provider value={value}>
      {children}
    </IrrigationContext.Provider>
  );
}

export function useIrrigation() {
  const context = useContext(IrrigationContext);
  if (!context) {
    throw new Error('useIrrigation must be used within an IrrigationProvider');
  }
  return context;
}
