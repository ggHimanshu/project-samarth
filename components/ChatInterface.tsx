import React, { useEffect, useRef } from 'react';
import { Message as MessageType } from '../types';
import Message from './Message';

interface ChatInterfaceProps {
  messages: MessageType[];
  isLoading: boolean;
}

const AiIcon = () => (
  <div className="w-10 h-10 bg-brand-primary text-white rounded-full flex items-center justify-center flex-shrink-0">
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
  </div>
);

const LoadingIndicator: React.FC = () => (
  <div className="flex items-start space-x-3">
    <AiIcon />
    <div className="p-4 max-w-xs bg-ai-bg dark:bg-gray-700 rounded-xl shadow-sm">
      <div className="flex items-center space-x-3">
        <div className="flex items-end h-8 space-x-1.5">
          <div className="w-2 h-4 bg-brand-light rounded-full animate-wave" style={{ animationDelay: '0.4s' }}></div>
          <div className="w-2 h-8 bg-brand-secondary rounded-full animate-wave" style={{ animationDelay: '0s' }}></div>
          <div className="w-2 h-6 bg-brand-primary rounded-full animate-wave" style={{ animationDelay: '0.2s' }}></div>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Samarth is thinking...</p>
      </div>
    </div>
  </div>
);


const ChatInterface: React.FC<ChatInterfaceProps> = ({ messages, isLoading }) => {
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div className="space-y-6">
      {messages.map((msg) => (
        <Message key={msg.id} message={msg} />
      ))}
      {isLoading && <LoadingIndicator />}
      <div ref={endOfMessagesRef} />
    </div>
  );
};

export default ChatInterface;