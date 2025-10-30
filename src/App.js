import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Settings from './components/Settings';
import PodcastGenerator from './pages/PodcastGenerator';
import VoiceLibrary from './pages/VoiceLibrary';
import History from './pages/History';

function App() {
  const [selectedModel, setSelectedModel] = useState('fishAudio');
  const [modelSettings, setModelSettings] = useState({
    chatterbox: {
      exaggeration: 0,
      cfgWeight: 5.0,
      temperature: 0.7
    },
    vibeVoice: {
      cfgWeight: 5.0,
      speed: 1.0
    },
    fishAudio: {
      topP: 0.7,
      temperature: 0.7,
      repetitionPenalty: 1.5
    },
    outputQuality: 'high',
    audioFormat: 'mp3'
  });

  const [voices, setVoices] = useState([
    { id: 1, name: 'Professional Male', model: 'chatterbox' },
    { id: 2, name: 'Professional Female', model: 'chatterbox' },
    { id: 3, name: 'Casual Male', model: 'vibeVoice' },
    { id: 4, name: 'Casual Female', model: 'fishAudio' }
  ]);

  return (
    <Router>
      <div className="app-container">
        <Sidebar />
        <div className="main-content">
          <div className="content-area">
            <Routes>
              <Route path="/" element={<Navigate to="/podcast-generator" replace />} />
              <Route
                path="/podcast-generator"
                element={
                  <PodcastGenerator
                    voices={voices}
                    selectedModel={selectedModel}
                    modelSettings={modelSettings}
                  />
                }
              />
              <Route
                path="/voice-library"
                element={
                  <VoiceLibrary
                    voices={voices}
                    setVoices={setVoices}
                  />
                }
              />
              <Route path="/history" element={<History />} />
            </Routes>
          </div>
          <Settings
            selectedModel={selectedModel}
            setSelectedModel={setSelectedModel}
            modelSettings={modelSettings}
            setModelSettings={setModelSettings}
          />
        </div>
      </div>
    </Router>
  );
}

export default App;
