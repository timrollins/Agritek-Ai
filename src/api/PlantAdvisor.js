import PLANTS from '../data/plantNeeds/index';
import diseases from '../data/plantNeeds/diseases.json';
import weatherStress from '../data/plantNeeds/weatherStress.json';

/**
 * PlantAdvisor - Agentic system that generates intelligent recommendations
 * based on: plant type, growth stage, weather conditions, and detected issues
 */

class PlantAdvisor {
  constructor(plantKey) {
    this.plant = PLANTS[plantKey?.toLowerCase()];
    this.plantKey = plantKey?.toLowerCase();
    this.plantDiseases = diseases[this.plantKey] || [];
    this.weatherStressData = weatherStress.weatherStress || {};
  }

  /**
   * Analyze weather and return stress conditions
   * @param {object} weatherData - from OpenWeatherMap API
   * @returns {array} stress conditions detected
   */
  analyzeWeather(weatherData) {
    if (!weatherData) return [];

    const stresses = [];
    const temp = weatherData.main?.temp;
    const humidity = weatherData.main?.humidity;
    const description = weatherData.weather?.[0]?.description?.toLowerCase() || '';
    const windSpeed = weatherData.wind?.speed || 0; // m/s, convert to km/h

    // Temperature checks
    if (temp > 35) stresses.push('toohot');
    if (temp < 10) stresses.push('toocold');
    if (windSpeed * 3.6 > 25) stresses.push('towindy'); // convert m/s to km/h

    // Humidity + description checks
    if (description.includes('rain') || description.includes('cloud')) {
      if (humidity > 80) stresses.push('toorainy');
    }
    if (humidity < 30 && description.includes('clear')) {
      stresses.push('toودرy');
    }
    if (description.includes('clear') && temp > 30) {
      stresses.push('toosunny');
    }

    return stresses;
  }

  /**
   * Detect disease based on symptoms provided by user
   * @param {string} symptomOrDiseaseName - symptom description or disease name
   * @returns {object|null} matched disease or null
   */
  detectDisease(symptomOrDiseaseName) {
    if (!symptomOrDiseaseName) return null;

    const query = symptomOrDiseaseName.toLowerCase();

    // Exact match first
    const exactMatch = this.plantDiseases.find(
      d => d.name.toLowerCase() === query
    );
    if (exactMatch) return exactMatch;

    // Symptom search
    const symptomMatch = this.plantDiseases.find(d =>
      d.symptoms.some(s => s.toLowerCase().includes(query))
    );
    return symptomMatch || null;
  }

  /**
   * Get current stage recommendation based on growth progress
   * @param {number} daysFromPlanting - days since planting
   * @returns {object} current stage info
   */
  getCurrentStage(daysFromPlanting = 0) {
    if (!this.plant) return null;

    let accumulatedDays = 0;
    for (const stage of this.plant.stages) {
      accumulatedDays += stage.duration_days;
      if (daysFromPlanting <= accumulatedDays) {
        const daysInStage = daysFromPlanting - (accumulatedDays - stage.duration_days);
        return {
          ...stage,
          daysInCurrentStage: daysInStage,
          progressPercent: Math.round((daysInStage / stage.duration_days) * 100),
        };
      }
    }

    // Return last stage if beyond all
    return {
      ...this.plant.stages[this.plant.stages.length - 1],
      daysInCurrentStage: 999,
      progressPercent: 100,
    };
  }

  /**
   * Get weather stress details
   * @param {string} stressKey - 'toohot', 'toocold', etc.
   * @returns {object} stress details
   */
  getStressDetails(stressKey) {
    return this.weatherStressData[stressKey] || null;
  }

  /**
   * Main recommendation engine - combines all data
   * @param {object} context - { weatherData, symptom, daysFromPlanting, customInput }
   * @returns {object} comprehensive recommendations
   */
  generateRecommendations(context = {}) {
    const { weatherData, symptom, daysFromPlanting = 0 } = context;

    const recommendations = {
      plantName: this.plant?.name || 'Unknown Plant',
      timestamp: new Date().toISOString(),
      issues: [],
      actions: [],
      warnings: [],
    };

    // --- Weather Analysis ---
    const stresses = this.analyzeWeather(weatherData);
    if (stresses.length > 0) {
      recommendations.issues.push({
        type: 'weather',
        stresses: stresses,
        details: stresses.map(s => this.getStressDetails(s)),
      });

      // Generate urgent weather-based actions
      stresses.forEach(stress => {
        const stressDetail = this.getStressDetails(stress);
        if (stressDetail?.urgent_actions) {
          recommendations.actions.push({
            priority: 'URGENT',
            category: `Weather - ${stress.toUpperCase()}`,
            actions: stressDetail.urgent_actions,
          });
        }
      });
    }

    // --- Disease Detection ---
    if (symptom) {
      const detectedDisease = this.detectDisease(symptom);
      if (detectedDisease) {
        recommendations.issues.push({
          type: 'disease',
          name: detectedDisease.name,
          symptoms: detectedDisease.symptoms,
          causes: detectedDisease.causes,
        });

        recommendations.actions.push({
          priority: 'HIGH',
          category: `Disease Treatment - ${detectedDisease.name}`,
          actions: detectedDisease.treatment,
          prevention: detectedDisease.prevention,
        });

        recommendations.warnings.push(
          `Detected: ${detectedDisease.name}. Immediate treatment recommended.`
        );
      }
    }

    // --- Growth Stage Analysis ---
    const currentStage = this.getCurrentStage(daysFromPlanting);
    if (currentStage) {
      recommendations.issues.push({
        type: 'growth_stage',
        stage: currentStage.stage,
        progress: `${currentStage.progressPercent}% complete`,
        daysRemaining: currentStage.duration_days - currentStage.daysInCurrentStage,
      });

      // Stage-specific recommendations
      recommendations.actions.push({
        priority: 'MEDIUM',
        category: `Stage Requirements - ${currentStage.stage}`,
        water: currentStage.water,
        temperature: currentStage.temperature_c,
        irrigation: currentStage.irrigation_period,
        fertilizers: currentStage.fertilizers,
        other: currentStage.other,
      });
    }

    // --- Integrated weather + stage + disease logic ---
    if (stresses.includes('toohot') && currentStage?.stage === 'Flowering') {
      recommendations.actions.push({
        priority: 'CRITICAL',
        category: 'Critical Combined Issue',
        action: 'Hot weather during flowering can cause flower/fruit drop. Provide immediate shade and increase watering.',
        steps: [
          'Deploy 30-40% shade cloth NOW',
          'Water deeply morning and evening',
          'Avoid fertilizing (nitrogen will worsen stress)',
          'Remove any dropped flowers/fruits to redirect energy',
        ],
      });
    }

    if (stresses.includes('toorainy') && this.plantDiseases.some(d => d.causes.includes('wet'))) {
      recommendations.warnings.push(
        'HIGH DISEASE RISK: Wet conditions + disease history. Apply preventive fungicide now.'
      );
      recommendations.actions.push({
        priority: 'HIGH',
        category: 'Fungal Prevention (Wet Conditions)',
        actions: [
          'Improve drainage immediately',
          'Apply copper or sulfur fungicide',
          'Avoid overhead watering',
          'Prune to increase air circulation',
          'Remove any existing diseased leaves',
        ],
      });
    }

    if (stresses.includes('toودرy') && currentStage?.stage.includes('Flowering')) {
      recommendations.warnings.push(
        'Drought during flowering = poor fruit set. Increase irrigation immediately.'
      );
    }

    return recommendations;
  }

  /**
   * Simple assistant chat for user queries
   * @param {string} userQuery - free-form user question
   * @returns {string} response
   */
  askAdvisor(userQuery) {
    const query = userQuery.toLowerCase();

    if (query.includes('water')) {
      const stage = this.getCurrentStage();
      return `Current stage (${stage.stage}): ${stage.water.frequency} - ${stage.water.amount}`;
    }
    if (query.includes('disease') || query.includes('sick')) {
      return `Common diseases for ${this.plant.name}: ${this.plantDiseases.map(d => d.name).join(', ')}`;
    }
    if (query.includes('fertiliz')) {
      const stage = this.getCurrentStage();
      return `${stage.stage}: ${stage.fertilizers}`;
    }
    if (query.includes('temperature') || query.includes('temp')) {
      const stage = this.getCurrentStage();
      return `${stage.stage}: ${stage.temperature_c.min}°C - ${stage.temperature_c.max}°C`;
    }

    return 'Ask about water, temperature, fertilizer, disease, or growth stage!';
  }
}

export default PlantAdvisor;
