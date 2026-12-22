 
import { useState } from 'react';

const conversations = [
  'Hello NEXUS',
  'Project development',
  'Research and agriculture',
  'Ideas for the future',
  'Previous conversation',
  'System architecture',
  'Personal workspace',
];

export default function useChat(setMobileNavOpen) {
  const [activeChat, setActiveChat] = useState('Hello NEXUS');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);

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

  return {
    conversations,
    activeChat,
    setActiveChat,
    message,
    setMessage,
    messages,
    setMessages,
    sendMessage,
    startNewConversation,
  };
}
