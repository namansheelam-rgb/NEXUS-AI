import nyanCat from '../../Assets/nyan-cat.gif';
import React from 'react';
import LiquidCore from '../../LiquidCore.jsx';

export default function Chat({
  Icon,
  messages,
  message,
  setMessage,
  sendMessage,
  mobileNavOpen,
  setMobileNavOpen
}) {
  return (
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
  );
}
