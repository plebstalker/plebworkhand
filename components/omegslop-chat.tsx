'use client';

import { useState, useRef, useEffect } from 'react';
import { useSpeech } from '@/hooks/use-speech';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export default function OmegslopChat() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'assistant', content: 'Hi! I\'m Omegslop. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [videoMode, setVideoMode] = useState(false);
  
  const { speak, stopSpeaking } = useSpeech();
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    chatContainerRef.current?.scrollTo({
      top: chatContainerRef.current.scrollHeight,
      behavior: 'smooth'
    });
  }, [messages]);

  // Speak when AI replies in Video Mode
  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    if (videoMode && lastMessage?.role === 'assistant' && lastMessage.content) {
      speak(lastMessage.content);
    }
  }, [messages, videoMode, speak]);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate AI response (replace with real API call later)
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "That's an interesting question! I'm Omegslop, an AI chatbot inspired by Omegle. What would you like to talk about?"
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsLoading(false);
    }, 1200);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white px-6 py-4 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-orange-600">omegslop</h1>
        
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setMessages([{ id: '1', role: 'assistant', content: 'Hi! I\'m Omegslop. How can I help you today?' }]);
              stopSpeaking();
            }}
            className="px-5 py-2 text-sm font-medium text-orange-600 hover:bg-orange-100 rounded-lg transition"
          >
            New Chat
          </button>

          <button
            onClick={() => setVideoMode(!videoMode)}
            className={`px-5 py-2 text-sm font-medium rounded-lg transition ${
              videoMode 
                ? 'bg-orange-600 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {videoMode ? 'Text Mode' : 'Video Mode'}
          </button>
        </div>
      </header>

      {/* Video / Avatar Area */}
      {videoMode && (
        <div className="h-96 bg-gray-50 border-b flex flex-col items-center justify-center">
          <div className="w-52 h-52 bg-orange-100 rounded-full flex items-center justify-center text-8xl mb-6 shadow-inner">
            👾
          </div>
          <p className="text-2xl font-medium text-orange-600 mb-2">
            Omegslop AI
          </p>
          <p className="text-gray-500">Video Mode • Speaking when I reply</p>
        </div>
      )}

      {/* Chat Messages */}
      <div 
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 bg-white"
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] px-5 py-3.5 rounded-2xl text-[17px] leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-orange-600 text-white rounded-br-none'
                  : 'bg-gray-100 text-gray-900 rounded-bl-none'
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 px-5 py-3.5 rounded-2xl rounded-bl-none">
              <span className="animate-pulse">Omegslop is thinking...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input Bar */}
      <div className="border-t border-gray-200 bg-white p-4">
        <div className="max-w-4xl mx-auto flex gap-3">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a message..."
            rows={1}
            className="flex-1 resize-y min-h-[52px] max-h-52 px-6 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:border-orange-500 text-[17px]"
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim() || isLoading}
            className="px-8 bg-orange-600 hover:bg-orange-700 disabled:bg-gray-300 text-white rounded-2xl font-medium transition"
          >
            Send
          </button>
        </div>
        <p className="text-center text-xs text-gray-400 mt-3">
          Omegslop • Light & Simple
        </p>
      </div>
    </div>
  );
}