import React, { useState } from 'react';
import './VoiceLibrary.css';

function VoiceLibrary({ voices, setVoices }) {
  // Disable all content, render only a message
  return (
    <div className="voice-library-disabled" style={{ padding:40, textAlign:'center', fontSize:'1.3em', color:'#aaa'}}>
      Voice Library is currently not accessible.
    </div>
  );
}

export default VoiceLibrary;
