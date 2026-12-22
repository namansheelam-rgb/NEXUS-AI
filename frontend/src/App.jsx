import React, { useState } from 'react';
import Icon from './components/ui/Icon.jsx';
import Sidebar from './components/Sidebar/Sidebar.jsx';
import Chat from './components/Chat/Chat.jsx';
import ContextPanel from './components/ContextPanel/ContextPanel.jsx';
import useChat from './hooks/useChat.js';


function App() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const {
  conversations,
  activeChat,
  setActiveChat,
  message,
  setMessage,
  messages,
  setMessages,
  sendMessage,
  startNewConversation,
} = useChat(setMobileNavOpen);

  const [panelsOpen, setPanelsOpen] = useState(true);
  const [activeSection, setActiveSection] = useState('Conversations');
  

  return (
    <main className={`nexus-shell ${panelsOpen ? '' : 'panels-collapsed'}`}>

<Sidebar
  Icon={Icon}
  conversations={conversations}
  activeChat={activeChat}
  setActiveChat={setActiveChat}
  setMessages={setMessages}
  panelsOpen={panelsOpen}
  setPanelsOpen={setPanelsOpen}
  mobileNavOpen={mobileNavOpen}
  setMobileNavOpen={setMobileNavOpen}
  activeSection={activeSection}
  setActiveSection={setActiveSection}
  startNewConversation={startNewConversation}
/>

      <Chat
  Icon={Icon}
  messages={messages}
  message={message}
  setMessage={setMessage}
  sendMessage={sendMessage}
  mobileNavOpen={mobileNavOpen}
  setMobileNavOpen={setMobileNavOpen}
/>

{panelsOpen && <ContextPanel />}

    </main>
  );
}

export default App;
