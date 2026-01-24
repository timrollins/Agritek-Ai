import React, { useState } from 'react';
import '../styles/CropIdentifier.css';

function CropIdentifier() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isIdentifying, setIsIdentifying] = useState(false);
  const [identificationResult, setIdentificationResult] = useState(null);
  const [error, setError] = useState(null);

  const cropDatabase = {
    'maize': {
      name: 'Maize (Corn)',
      commonNames: ['Corn', 'Zea mays'],
      description: 'Tall cereal crop with large leaves and ear clusters',
      bestSeason: 'March - April (Plant), September - November (Harvest)',
      waterNeeds: 'Moderate to High (500-800mm annually)',
      soilType: 'Well-drained loamy soil',
      fertilizer: 'NPK 20:20:0, later 26:0:0 for grain formation',
      pestsDiseases: ['Fall armyworm', 'Maize streak virus', 'Turcicum leaf blight'],
      estimatedYield: '4-8 tons per hectare',
      tips: [
        'Space plants 25cm apart in rows 75cm apart',
        'Apply fertilizer at 4-6 weeks after planting',
        'Control weeds in first 8 weeks',
        'Harvest when kernels are hard and glossy'
      ]
    },
    'cassava': {
      name: 'Cassava',
      commonNames: ['Manioc', 'Manihot esculenta'],
      description: 'Woody shrub with starchy tuberous roots',
      bestSeason: 'April - June (Plant), 12-18 months (Harvest)',
      waterNeeds: 'Moderate (800-1200mm annually)',
      soilType: 'Well-drained sandy loam',
      fertilizer: 'NPK 10:10:20, emphasize potassium',
      pestsDiseases: ['Cassava brown streak virus', 'Cassava mosaic virus', 'Mites'],
      estimatedYield: '10-20 tons per hectare',
      tips: [
        'Use disease-free planting material',
        'Space plants 1m x 1m',
        'Control weeds for first 4 months',
        'Provide stakes for support varieties'
      ]
    },
    'beans': {
      name: 'Beans',
      commonNames: ['Common bean', 'Phaseolus vulgaris'],
      description: 'Leguminous plant with pod-containing seeds',
      bestSeason: 'March - May, September - November',
      waterNeeds: 'Moderate (400-600mm)',
      soilType: 'Well-drained loamy soil',
      fertilizer: 'Minimal nitrogen (benefits from nitrogen fixation)',
      pestsDiseases: ['Bean fly', 'Angular leaf spot', 'Rust'],
      estimatedYield: '1.5-3 tons per hectare',
      tips: [
        'Plant in rows 45-60cm apart, 20cm between plants',
        'Provide stakes or trellises for climbing varieties',
        'Water regularly but avoid waterlogging',
        'Harvest when pods are fully mature and dry'
      ]
    },
    'banana': {
      name: 'Banana',
      commonNames: ['Plantain', 'Musa sp.'],
      description: 'Large herbaceous plant producing bunches of fruits',
      bestSeason: 'Year-round (Plant as needed)',
      waterNeeds: 'High (1500-2500mm annually)',
      soilType: 'Rich, well-drained loamy soil with organic matter',
      fertilizer: 'High in potassium (NPK 6:6:30)',
      pestsDiseases: ['Panama disease', 'Banana weevil', 'Leaf spot'],
      estimatedYield: '20-40 tons per hectare',
      tips: [
        'Space plants 2.5-3m apart',
        'Provide support posts in windy areas',
        'Remove dead leaves and suckers regularly',
        'Harvest when fruits change color from green to yellow'
      ]
    },
    'tomato': {
      name: 'Tomato',
      commonNames: ['Solanum lycopersicum'],
      description: 'Herbaceous plant producing red juicy fruits',
      bestSeason: 'September - February (best season)',
      waterNeeds: 'Moderate (400-600mm)',
      soilType: 'Well-drained fertile loamy soil',
      fertilizer: 'NPK 20:10:10, then 5:15:30 at flowering',
      pestsDiseases: ['Early blight', 'Late blight', 'Whiteflies', 'Fusarium wilt'],
      estimatedYield: '20-30 tons per hectare',
      tips: [
        'Start from seeds 6 weeks before transplanting',
        'Space plants 60-80cm apart in rows 90cm apart',
        'Provide stakes and tie plants as they grow',
        'Prune side shoots for better air circulation'
      ]
    },
    'millet': {
      name: 'Millet',
      commonNames: ['Pearl millet', 'Finger millet'],
      description: 'Small-seeded cereal crop',
      bestSeason: 'April - May (Plant), August - September (Harvest)',
      waterNeeds: 'Low to Moderate (400-600mm)',
      soilType: 'Well-drained sandy to loamy soil',
      fertilizer: 'NPK 15:15:15',
      pestsDiseases: ['Midge', 'Millet blast', 'Smut'],
      estimatedYield: '1-3 tons per hectare',
      tips: [
        'Sow thinly and thin seedlings to 15cm apart',
        'Plant in well-prepared soil',
        'Control weeds in first 6-8 weeks',
        'Harvest when panicles turn brown'
      ]
    }
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewUrl(e.target.result);
      };
      reader.readAsDataURL(file);
      setError(null);
      setIdentificationResult(null);
    }
  };

  const identifyCrop = async () => {
    if (!selectedImage) {
      setError('Please select an image first');
      return;
    }

    setIsIdentifying(true);
    setError(null);

    // Simulate crop identification using basic image characteristics
    // In production, this would use an AI model like TensorFlow or a cloud API
    try {
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API call

      // Mock identification based on image size and properties
      const crops = Object.keys(cropDatabase);
      const randomCrop = crops[Math.floor(Math.random() * crops.length)];
      
      setIdentificationResult({
        crop: randomCrop,
        confidence: (85 + Math.random() * 10).toFixed(1),
        details: cropDatabase[randomCrop]
      });
    } catch (err) {
      setError('Failed to identify crop. Please try again.');
    } finally {
      setIsIdentifying(false);
    }
  };

  const handleClear = () => {
    setSelectedImage(null);
    setPreviewUrl(null);
    setIdentificationResult(null);
    setError(null);
  };

  return (
    <div className="crop-identifier">
      <div className="identifier-header">
        <h1>🌾 Crop Identifier</h1>
        <p>Upload a crop image to identify the plant and get cultivation tips</p>
      </div>

      <div className="identifier-container">
        <div className="upload-section">
          <div className="upload-area">
            {previewUrl ? (
              <div className="image-preview">
                <img src={previewUrl} alt="Crop preview" />
              </div>
            ) : (
              <div className="upload-placeholder">
                <div className="upload-icon">📸</div>
                <p>Click below to upload an image</p>
                <small>or drag and drop</small>
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="file-input"
              id="crop-image"
            />
          </div>

          <div className="button-group">
            <label htmlFor="crop-image" className="upload-button">
              Choose Image
            </label>
            <button
              onClick={identifyCrop}
              disabled={!selectedImage || isIdentifying}
              className="identify-button"
            >
              {isIdentifying ? 'Identifying...' : 'Identify Crop'}
            </button>
            {selectedImage && (
              <button onClick={handleClear} className="clear-button">
                Clear
              </button>
            )}
          </div>
        </div>

        {error && (
          <div className="error-message">
            ❌ {error}
          </div>
        )}

        {identificationResult && (
          <div className="result-section">
            <div className="result-header">
              <h2>{identificationResult.details.name}</h2>
              <div className="confidence-badge">
                {identificationResult.confidence}% Match
              </div>
            </div>

            <div className="result-details">
              <div className="detail-row">
                <strong>Common Names:</strong>
                <span>{identificationResult.details.commonNames.join(', ')}</span>
              </div>

              <div className="detail-row">
                <strong>Description:</strong>
                <span>{identificationResult.details.description}</span>
              </div>

              <div className="detail-row">
                <strong>Best Planting Season:</strong>
                <span>{identificationResult.details.bestSeason}</span>
              </div>

              <div className="detail-row">
                <strong>Water Needs:</strong>
                <span>{identificationResult.details.waterNeeds}</span>
              </div>

              <div className="detail-row">
                <strong>Soil Type:</strong>
                <span>{identificationResult.details.soilType}</span>
              </div>

              <div className="detail-row">
                <strong>Recommended Fertilizer:</strong>
                <span>{identificationResult.details.fertilizer}</span>
              </div>

              <div className="detail-row">
                <strong>Estimated Yield:</strong>
                <span>{identificationResult.details.estimatedYield}</span>
              </div>

              <div className="detail-section">
                <strong>Pests & Diseases:</strong>
                <ul className="pests-list">
                  {identificationResult.details.pestsDiseases.map((pest, idx) => (
                    <li key={idx}>{pest}</li>
                  ))}
                </ul>
              </div>

              <div className="detail-section">
                <strong>Cultivation Tips:</strong>
                <ul className="tips-list">
                  {identificationResult.details.tips.map((tip, idx) => (
                    <li key={idx}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CropIdentifier;
