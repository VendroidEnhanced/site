import React from 'react';

const Buttons = () => {
  return (
    <div style={{ marginTop: '20px' }}>
      <a href="/download" style={{ width: '100%', height: '100%' }}>
        <button className="responsive">
          <i>memory</i>
          Initialize Neural Download
        </button>
      </a>
      <div style={{ display: 'flex', marginTop: '16px', gap: '8px' }}>
        <a href="https://discord.gg/6ckFahqUcd" style={{ width: '100%', height: '100%' }}>
          <button className="responsive fill">
            <i>auto_awesome</i>
            AI Support Synergy
          </button>
        </a>
        <a href="https://github.com/nin0-dev/VendroidEnhanced" style={{ width: '100%', height: '100%' }}>
          <button className="responsive fill">
            <i>terminal</i>
            Source Intelligence
          </button>
        </a>
      </div>
    </div>
  );
};

export default Buttons;
