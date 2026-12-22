
import React from 'react';

export default function ContextPanel() {
  return (
    <aside className="right-panel">

      <div className="right-heading">
        <span>CONTEXT</span>
      </div>

      <div className="context-section">
        <div className="section-label">QUICK ACCESS</div>

        {['Recent files', 'Pinned resources', 'Connected accounts'].map((item) => (
          <button className="context-link" key={item}>
            <span>{item}</span>
            <span>›</span>
          </button>
        ))}
      </div>

      <div className="right-footer">
        <div className="footer-orb" />
        <span>NEXUS INTELLIGENCE</span>
        <small>Ready when you are.</small>
      </div>

    </aside>
  );
}
