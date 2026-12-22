
import React from 'react';

export default function Sidebar({
  Icon,
  conversations,
  activeChat,
  setActiveChat,
  setMessages,
  panelsOpen,
  setPanelsOpen,
  mobileNavOpen,
  setMobileNavOpen,
  activeSection,
  setActiveSection,
  startNewConversation
}) {
  return (
    <>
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
            ['NEXUS Files', 'folder']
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
    </>
  );
}
