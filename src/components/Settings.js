import React from 'react';
import './Settings.css';

function Settings({ selectedModel, setSelectedModel, modelSettings, setModelSettings }) {
  const updateModelSetting = (model, setting, value) => {
    setModelSettings(prev => ({
      ...prev,
      [model]: {
        ...prev[model],
        [setting]: value
      }
    }));
  };

  return (
    <div className="settings-panel">
      <h2 className="settings-title">Settings</h2>

      <div className="settings-section">
        <h3 className="settings-section-title">AI Model</h3>

        <div className="model-selector">
          <div
            className={`model-option ${selectedModel === 'fishAudio' ? 'active' : ''}`}
            onClick={() => setSelectedModel('fishAudio')}
          >
            <div className="model-header">
              <span className="model-name">FishAudio</span>
            </div>
          </div>

          <div
            className={`model-option ${selectedModel === 'chatterbox' ? 'active' : ''}`}
            onClick={() => setSelectedModel('chatterbox')}
          >
            <div className="model-header">
              <span className="model-name">Chatterbox Pro</span>
            </div>
            <p className="model-description">Currently not supported</p>
          </div>

          <div
            className={`model-option ${selectedModel === 'vibeVoice' ? 'active' : ''}`}
            onClick={() => setSelectedModel('vibeVoice')}
          >
            <div className="model-header">
              <span className="model-name">Vibe Voice</span>
            </div>
            <p className="model-description">Currently not supported</p>
          </div>
        </div>
      </div>

      {/* Chatterbox Settings */}
      {selectedModel === 'chatterbox' && (
        <div className="settings-section">
          <div className="slider-container">
            <div className="slider-header">
              <span className="slider-label">Exaggeration</span>
              <span className="slider-value">{modelSettings.chatterbox.exaggeration.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={modelSettings.chatterbox.exaggeration}
              onChange={(e) =>
                updateModelSetting('chatterbox', 'exaggeration', parseFloat(e.target.value))
              }
            />
            <div className="slider-labels">
              <span>None</span>
              <span>Exaggerated</span>
            </div>
          </div>

          <div className="slider-container">
            <div className="slider-header">
              <span className="slider-label">CFG Weight</span>
              <span className="slider-value">{modelSettings.chatterbox.cfgWeight.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              step="0.5"
              value={modelSettings.chatterbox.cfgWeight}
              onChange={(e) =>
                updateModelSetting('chatterbox', 'cfgWeight', parseFloat(e.target.value))
              }
            />
            <div className="slider-labels">
              <span>0</span>
              <span>10</span>
            </div>
          </div>

          <div className="slider-container">
            <div className="slider-header">
              <span className="slider-label">Temperature</span>
              <span className="slider-value">{modelSettings.chatterbox.temperature.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0"
              max="2"
              step="0.05"
              value={modelSettings.chatterbox.temperature}
              onChange={(e) =>
                updateModelSetting('chatterbox', 'temperature', parseFloat(e.target.value))
              }
            />
            <div className="slider-labels">
              <span>0</span>
              <span>2</span>
            </div>
          </div>
        </div>
      )}

      {/* Vibe Voice Settings */}
      {selectedModel === 'vibeVoice' && (
        <div className="settings-section">
          <div className="slider-container">
            <div className="slider-header">
              <span className="slider-label">CFG Weight</span>
              <span className="slider-value">{modelSettings.vibeVoice.cfgWeight.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              step="0.5"
              value={modelSettings.vibeVoice.cfgWeight}
              onChange={(e) =>
                updateModelSetting('vibeVoice', 'cfgWeight', parseFloat(e.target.value))
              }
            />
            <div className="slider-labels">
              <span>0</span>
              <span>10</span>
            </div>
          </div>

          <div className="slider-container">
            <div className="slider-header">
              <span className="slider-label">Speed</span>
              <span className="slider-value">{modelSettings.vibeVoice.speed.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.05"
              value={modelSettings.vibeVoice.speed}
              onChange={(e) =>
                updateModelSetting('vibeVoice', 'speed', parseFloat(e.target.value))
              }
            />
            <div className="slider-labels">
              <span>Slower</span>
              <span>Faster</span>
            </div>
          </div>
        </div>
      )}

      {/* FishAudio Settings */}
      {selectedModel === 'fishAudio' && (
        <div className="settings-section">
          <div className="slider-container">
            <div className="slider-header">
              <span className="slider-label">Top p</span>
              <span className="slider-value">{modelSettings.fishAudio.topP}</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={modelSettings.fishAudio.topP}
              onChange={(e) =>
                updateModelSetting('fishAudio', 'topP', parseFloat(e.target.value))
              }
            />
            <div className="slider-labels">
              <span>0</span>
              <span>1</span>
            </div>
          </div>

          <div className="slider-container">
            <div className="slider-header">
              <span className="slider-label">Temperature</span>
              <span className="slider-value">{modelSettings.fishAudio.temperature.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0"
              max="2"
              step="0.05"
              value={modelSettings.fishAudio.temperature}
              onChange={(e) =>
                updateModelSetting('fishAudio', 'temperature', parseFloat(e.target.value))
              }
            />
            <div className="slider-labels">
              <span>0</span>
              <span>2</span>
            </div>
          </div>

          <div className="slider-container">
            <div className="slider-header">
              <span className="slider-label">Repetition Penalty</span>
              <span className="slider-value">
                {modelSettings.fishAudio.repetitionPenalty.toFixed(2)}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="2"
              step="0.05"
              value={modelSettings.fishAudio.repetitionPenalty}
              onChange={(e) =>
                updateModelSetting('fishAudio', 'repetitionPenalty', parseFloat(e.target.value))
              }
            />
            <div className="slider-labels">
              <span>0</span>
              <span>2</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Settings;
