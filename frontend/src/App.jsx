import nyanCat from './Assets/nyan-cat.gif';
import React, { useState } from 'react';
import LiquidCore from './LiquidCore.jsx';

const conversations = [
  'Hello NEXUS',
  'Project development',
  'Research and agriculture',
  'Ideas for the future',
  'Previous conversation',
  'System architecture',
  'Personal workspace',
];

function Icon({ name, size = 18 }) {
  const paths = {
    menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    chat: <><path d="M21 11.5a8.5 8.5 0 0 1-9 8.5 9 9 0 0 1-4-.9L3 21l1.9-4.5A8 8 0 0 1 3 11.5 8.5 8.5 0 0 1 12 3a8.5 8.5 0 0 1 9 8.5Z" /></>,
    folder: <><path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.5.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.5-.9l-1.7.6-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.8l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.5-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.5.9l1.7-.6 1.4 2.4-1.4 1.1a7 7 0 0 1-.1 1.7Z" /></>,
    pin: <><path d="m16 3 5 5-4 1-4 4-1 5-2-2-4 4-1-1 4-4-2-2 5-1 4-4Z" /></>,
    panel: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M16 4v16" /></>,
    send: <><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></>,
    attach: <><path d="m21 11.5-8.5 8.5a5 5 0 0 1-7-7l9-9a3.5 3.5 0 0 1 5 5l-9 9a2 2 0 0 1-3-3l8-8" /></>,
    mic: <><rect x="9" y="2" width="6" height="13" rx="3" /><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3m-4 0h8" /></>,
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function App() {
  const [activeChat, setActiveChat] = useState('Hello NEXUS');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [panelsOpen, setPanelsOpen] = useState(true);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('Conversations');

  function sendMessage(event) {
    event.preventDefault();

    const text = message.trim();
    if (!text) return;

    setMessages((current) => [...current, text]);
    setMessage('');
  }

  function startNewConversation() {
  setActiveChat('New conversation');
  setMessages([]);
  setMobileNavOpen(false);
}

  return (
    <main className={`nexus-shell ${panelsOpen ? '' : 'panels-collapsed'}`}>

      {/* LEFT SIDEBAR */}
      <aside className={`left-panel ${mobileNavOpen ? 'mobile-open' : ''}`}>
<button
  className="mobile-close-button"
  onClick={() => setMobileNavOpen(false)}
  aria-label="Close navigation"
>
  ×
</button>
        <div className="brand-row">
          <div className="brand-mark">N</div>

          <div className="brand-name">
            NEXUS<span> AI</span>
          </div>

          <button
            className="icon-button panel-toggle"
            onClick={() => setPanelsOpen(!panelsOpen)}
            aria-label={panelsOpen ? 'Minimize panels' : 'Expand panels'}
            title={panelsOpen ? 'Minimize panels' : 'Expand panels'}
          >
            <Icon name="panel" />
          </button>
        </div>

        <button
          className="new-chat"
          title="New conversation"
          aria-label="New conversation"
          onClick={startNewConversation}
        >
          <Icon name="plus" />
          <span>New conversation</span>
        </button>

        <div className="nav-group">
          <div className="section-label">WORKSPACE</div>

          {[
            ['Conversations', 'chat'],
            ['NEXUS Files', 'folder'],
          ].map(([label, icon]) => (
            <button
              key={label}
              className={`nav-item ${activeSection === label ? 'selected' : ''}`}
              title={label}
              aria-label={label}
              onClick={() => {
  setActiveSection(label);
  setMobileNavOpen(false);
}}
            >
              <Icon name={icon} />
              <span>{label}</span>
            </button>
          ))}
        </div>

        <div className="conversation-list">

          <div className="list-heading">
            <span>PINNED</span>
            <Icon name="pin" size={13} />
          </div>

          <button
            className={`conversation-item ${activeChat === 'Hello NEXUS' ? 'active' : ''}`}
            title="Hello NEXUS"
            onClick={() => {
              setActiveChat('Hello NEXUS');
              setMessages([]);
              setMobileNavOpen(false);
            }}
          >
            <span className="status-dot" />
            Hello NEXUS
          </button>

          <div className="list-heading recent-heading">
            <span>RECENT</span>
            <button className="small-icon" aria-label="Search">
              <Icon name="search" size={15} />
            </button>
          </div>

          {conversations.slice(1).map((chat) => (
            <button
              key={chat}
              className={`conversation-item ${activeChat === chat ? 'active' : ''}`}
              title={chat}
              onClick={() => {
                setActiveChat(chat);
                setMessages([]);
                setMobileNavOpen(false);
              }}
            >
              <span className="status-dot muted" />
              {chat}
            </button>
          ))}
        </div>

        {/* PROFILE AND SETTINGS */}
        <div className="profile-area">

          <div className="profile-avatar" title="Profile">
            N
          </div>

          <div className="profile-copy">
            <strong>Naman</strong>
            <span>Personal workspace</span>
          </div>

          <button
            className="icon-button"
            aria-label="Settings"
            title="Settings"
          >
            <Icon name="settings" />
          </button>

        </div>
      </aside>
{mobileNavOpen && (
  <button
    className="mobile-backdrop"
    onClick={() => setMobileNavOpen(false)}
    aria-label="Close navigation"
  />
)}
      {/* MAIN CHAT */}
      <section className="main-panel">
<button
  className="mobile-menu-button"
  onClick={() => setMobileNavOpen(true)}
  aria-label="Open navigation"
>
  <Icon name="menu" size={21} />
</button>
        <div className="connection-indicator">
          <i /> SYSTEM ONLINE
        </div>

        <div className="chat-scroll">
          <LiquidCore />

          {messages.length === 0 ? (
            <div className="welcome">
              <h1>Welcome to NEXUS</h1>
            </div>
          ) : (
            <div className="message-list">
              {messages.map((text, index) => (
                <div className="user-message" key={index}>
                  <span>{text}</span>
                </div>
              ))}

              <div className="local-note">
                Message displayed locally. AI connection will be added next.
              </div>
            </div>
          )}
        </div>

        {/* MESSAGE COMPOSER */}
        <div className="composer-area">
          <form className="composer" onSubmit={sendMessage}>

            <button
              type="button"
              className="composer-icon"
              aria-label="Attach file"
              title="Attach file"
            >
              <Icon name="attach" />
            </button>

            <input
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Message NEXUS..."
              aria-label="Message NEXUS"
            />

            <button
              type="button"
              className="composer-icon mic-button"
              aria-label="Voice input"
              title="Voice input"
            >
              <Icon name="mic" />
            </button>

            <button
              type="submit"
              className="send-button"
              aria-label="Send message"
              title="Send message"
            >
              <Icon name="send" size={17} />
            </button>

          </form>

          <div className="composer-footnote">
            <span>Trust me Bro.</span>
            <img
              src={nyanCat}
              alt="Nyan Cat"
              className="nyan-cat"
            />
          </div>
          </div>
        </section>

      {/* RIGHT CONTEXT PANEL */}
      {panelsOpen && (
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
      )}

    </main>
  );
}

export default App;
