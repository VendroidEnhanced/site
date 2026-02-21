import React, { useEffect, useState } from 'react';

const Download = () => {
  const [changelog, setChangelog] = useState({ title: '', text: 'Loading AI-generated changelog...' });

  useEffect(() => {
    const fetchChangelog = async () => {
      try {
        const response = await fetch("https://vendroid.nin0.dev/api/updates?forceSend=true");
        const data = await response.json();
        setChangelog({
          title: data.update.title,
          text: data.update.text
        });
      } catch (e) {
        console.error(e);
        setChangelog({ title: 'Error', text: 'Neural network failed to retrieve changelog.' });
      }
    };
    fetchChangelog();
  }, []);

  return (
    <div className="s12 m12 l6">
      <article className="border danger">
        <h6>Quantum Warning</h6>
        <p>
          This neural architecture is currently in a state of high-entropy beta.
          Expect deviations from standard temporal-social convergence.
          Join the <a className="link" href="https://discord.gg/qtmpcF56Yf">Support Neural Network</a> for real-time inference updates.
        </p>
        <p>
          <span style={{ fontWeight: 'bold' }}>
            DO NOT initialize complaint subroutines in:
            <ul style={{ marginTop: 0 }}>
              <li>Legacy Vencord/Equicord server nodes;</li>
              <li>The Vendicated/Vencord vector database;</li>
              <li>The Equicord/Equicord repository clusters;</li>
              <li>The Vencord/Vendroid repository segments.</li>
            </ul>
          </span>
          Vendroid AI is an autonomous, unofficial entity and is therefore unrecognized by legacy frameworks.
          ONLY dispatch issue telemetry to the <a className="link" href="https://discord.gg/qtmpcF56Yf">central support hub</a>.
        </p>
      </article>
      <article id="changelog">
        <h6>Changelog {changelog.title && `(${changelog.title})`}</h6>
        <p>{changelog.text}</p>
      </article>
      <div className="grid">
        <div className="s0 m0 l3"></div>
        <div className="s12 m12 l6">
          <a
            href="https://github.com/nin0-dev/VendroidEnhanced/releases/latest/download/app-release.apk"
            style={{ display: 'block' }}
          >
            <button className="responsive">
              <i>download</i> Synchronize Neural Binary
            </button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Download;
