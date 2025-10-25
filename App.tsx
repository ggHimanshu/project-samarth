import React, { useState, useCallback, useEffect } from 'react';
import { Message, Source } from './types';
import { runQuery } from './services/geminiService';
import Header from './components/Header';
import ChatInterface from './components/ChatInterface';
import InputBar from './components/InputBar';
import SampleQuestions from './components/SampleQuestions';

type Theme = 'light' | 'dark';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
      const storedTheme = window.localStorage.getItem('theme');
      if (storedTheme === 'light' || storedTheme === 'dark') {
        return storedTheme;
      }
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    }
    return 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const handleSend = useCallback(async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: 'user',
    };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const { text: aiText, sources } = await runQuery(text);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiText,
        sender: 'ai',
        sources,
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Sorry, I encountered an error. Please try again. Details: ${errorMessage}`);
      const aiErrorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: `Sorry, I encountered an error. Please try again. \n\n**Details:** ${errorMessage}`,
        sender: 'ai',
        sources: [],
      };
      setMessages(prev => [...prev, aiErrorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleNewChat = useCallback(() => {
    setMessages([]);
    setIsLoading(false);
    setError(null);
  }, []);

  return (
    <div className="flex flex-col h-screen font-sans bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Header 
        theme={theme} 
        toggleTheme={toggleTheme} 
        onNewChat={handleNewChat}
        hasMessages={messages.length > 0}
      />
      <div className="flex-1 overflow-y-auto p-4 md:p-6">
        {messages.length === 0 && !isLoading && (
          <SampleQuestions onQuestionClick={handleSend} disabled={isLoading} />
        )}
        <ChatInterface messages={messages} isLoading={isLoading} />
      </div>
      <InputBar onSend={handleSend} isLoading={isLoading} />
    </div>
  );
};

export default App;