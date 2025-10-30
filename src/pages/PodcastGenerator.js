import React, { useState } from 'react';
import './PodcastGenerator.css';

function PodcastGenerator({ voices, selectedModel, modelSettings }) {
  const [text, setText] = useState('');
  const [numberOfSpeakers, setNumberOfSpeakers] = useState(1);
  const [speakers, setSpeakers] = useState({
    speaker1: { voice: '', text: '', audioFile: null }, // Added audioFile
    speaker2: { voice: '', text: '', audioFile: null }, // Added audioFile
    speaker3: { voice: '', text: '', audioFile: null }, // Added audioFile
    speaker4: { voice: '', text: '', audioFile: null }  // Added audioFile
  });
  const [language, setLanguage] = useState('english');
  const [isProcessing, setIsProcessing] = useState(false); // NEW
  const [audioURL, setAudioURL] = useState(null); // NEW

  const handleSpeakerVoiceChange = (speaker, voiceId) => {
    setSpeakers(prev => ({
      ...prev,
      [speaker]: { ...prev[speaker], voice: voiceId }
    }));
  };

  const handleSpeakerAudioUpload = (speaker, e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type === 'audio/wav') {
        setSpeakers(prev => ({
          ...prev,
          [speaker]: { ...prev[speaker], audioFile: file }
        }));
        console.log(`Audio file selected for ${speaker}:`, file.name);
      } else {
        alert('Please upload a .wav file.');
        e.target.value = null; // Clear the input
        setSpeakers(prev => ({
          ...prev,
          [speaker]: { ...prev[speaker], audioFile: null }
        }));
      }
    }
  };

  const handleNumberOfSpeakersChange = (num) => {
    setNumberOfSpeakers(num);
  };

  const handleGenerateAudio = async () => {
    if (selectedModel !== 'fishAudio') {
      alert('FishAudio API integration is only set up for FishAudio model!');
      return;
    }
    setIsProcessing(true); // NEW
    setAudioURL(null); // NEW: Clear previous
    const url = 'http://192.168.100.26:8000/api/tts';
    const formData = new FormData();
    formData.append('num_of_speaker', numberOfSpeakers);
    formData.append('text', text);
    // Add up to 4 speaker audio files (only those that are available).
    for (let i = 1; i <= numberOfSpeakers; i++) {
      const audioFile = speakers[`speaker${i}`]?.audioFile;
      if (audioFile) {
        formData.append(`speaker${i}_audio`, audioFile);
      }
    }
    // Default for optional speakers (if less than 4)
    for (let i = numberOfSpeakers + 1; i <= 4; i++) {
      formData.append(`speaker${i}_audio`, new Blob([], {type: 'audio/wav'}), '');
    }
    // FishAudio params: sourced from modelSettings.fishAudio (with fallback)
    const topP = modelSettings.fishAudio?.topP ?? 0.7;
    const repetitionPenalty = modelSettings.fishAudio?.repetitionPenalty ?? 1.5;
    const temperature = modelSettings.fishAudio?.temperature ?? 0.7;
    formData.append('top_p', topP);
    formData.append('repetition_penalty', repetitionPenalty);
    formData.append('temperature', temperature);

    try {
      const response = await fetch(url, {
        method: 'POST',
        body: formData,
      });
      if (!response.ok) {
        throw new Error('Error generating audio!');
      }
      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      setAudioURL(downloadUrl); // NEW: Save for preview and download UI
    } catch (err) {
      alert(`Failed to generate audio: ${err}`);
    } finally {
      setIsProcessing(false); // NEW
    }
  };

  const handleUploadText = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setText(event.target.result);
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="podcast-generator">
      <h1 className="page-title">Podcast Generator</h1>

      <div className="card">
        <div className="form-group">
          <label className="form-label">Number of Speakers</label>
          <div className="speaker-selector">
            {[1, 2, 3, 4].map((num) => (
              <label key={num} className="radio-option">
                <input
                  type="radio"
                  name="numberOfSpeakers"
                  value={num}
                  checked={numberOfSpeakers === num}
                  onChange={() => handleNumberOfSpeakersChange(num)}
                />
                <span className="radio-label">{num} {num === 1 ? 'Speaker' : 'Speakers'}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="form-group">
          <label className="form-label">Enter your podcast script</label>
          <div className="text-input-header">
            <button
              className="btn-upload"
              onClick={() => document.getElementById('text-file-upload').click()}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              Upload .txt
            </button>
            <input
              id="text-file-upload"
              type="file"
              accept=".txt"
              onChange={handleUploadText}
              style={{ display: 'none' }}
            />
          </div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={numberOfSpeakers === 1
              ? "Paste your podcast script here or upload a .txt file..."
              : "Paste your podcast script here or upload a .txt file...\n\nFor multiple speakers, use format:\nSpeaker 1: Hello there!\nSpeaker 2: Hi, how are you?"}
          />
        </div>
      </div>

      {/* Speaker uploads in a 2x2 grid, each in a box with border and label */}
      <div className="speaker-grid" style={{
        display: 'grid',
        gridTemplateColumns: numberOfSpeakers === 1 ? '1fr' : '1fr 1fr',
        gap: '28px 20px',
        maxWidth: numberOfSpeakers === 1 ? 300 : 650,
        margin: '38px auto 30px auto',
        padding: '10px 0',
        justifyItems: numberOfSpeakers === 1 ? 'center' : undefined,
      }}>
        {Array.from({ length: numberOfSpeakers }, (_, i) => {
          const speakerKey = `speaker${i + 1}`;
          const speaker = speakers[speakerKey];
          return (
            <div key={speakerKey} style={{ border: '1px solid #edf2fb', borderRadius: 12, padding: '16px 14px', background: '#fafcff', boxShadow: '0 1.5px 7px #dae7fa33', width: numberOfSpeakers === 1 ? 270 : 'auto', margin: numberOfSpeakers === 1 ? '0 auto' : undefined }}>
              <label className="form-label" style={{fontWeight: 500}}>Speaker {i + 1}</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 10 }}>
                <button
                  type="button"
                  className="btn-upload"
                  onClick={() => document.getElementById(`audio-file-upload-${speakerKey}`).click()}
                  style={{ padding: '7px 20px', borderRadius: 6, background:'#388fff', color:'#fff', border:'none', cursor:'pointer' }}
                >
                  Upload .wav
                </button>
                <input
                  id={`audio-file-upload-${speakerKey}`}
                  type="file"
                  accept=".wav"
                  onChange={(e) => handleSpeakerAudioUpload(speakerKey, e)}
                  style={{ display: 'none' }}
                />
                {speaker.audioFile && (
                  <div style={{ fontSize: '0.98em', color:'#333', marginTop: 8 }}>
                    {speaker.audioFile.name}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="card">
        <div className="form-group">
          <label className="form-label">Language</label>
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="en">English</option>
            <option value="zh">Chinese</option>
            <option value="ja">Japanese</option>
            <option value="de">German</option>
            <option value="fr">French</option>
            <option value="es">Spanish</option>
            <option value="ko">Korean</option>
            <option value="ar">Arabic</option>
            <option value="ru">Russian</option>
            <option value="nl">Dutch</option>
            <option value="it">Italian</option>
            <option value="pl">Polish</option>
            <option value="pt">Portuguese</option>
                      </select>
        </div>
      </div>

      <div className="generate-section">
        {isProcessing ? (
          <div className="processing">
            <span className="spinner" /> Generating audio...
          </div>
        ) : (
          <button
            className="btn-primary btn-generate"
            onClick={handleGenerateAudio}
            disabled={!text || !speakers.speaker1.audioFile}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
            Generate Podcast
          </button>
        )}
      </div>
      {audioURL && !isProcessing && (
        <div className="audio-preview-section">
          <h3>Audio Preview</h3>
          <audio controls src={audioURL} style={{ width: '100%' }} />
        </div>
      )}
    </div>
  );
}

export default PodcastGenerator;
