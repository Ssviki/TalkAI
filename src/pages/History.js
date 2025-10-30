import React, { useState } from 'react';
import './History.css';

function History() {
  // Disable all content, render only a message
  return (
    <div className="history-disabled" style={{ padding:40, textAlign:'center', fontSize:'1.3em', color:'#aaa'}}>
      History is currently not accessible.
    </div>
  );
}

export default History;
