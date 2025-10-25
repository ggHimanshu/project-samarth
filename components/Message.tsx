import React, { useState, useCallback } from 'react';
// Using a direct import for a modern ESM CDN
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Message as MessageType, Source } from '../types';

interface MessageProps {
  message: MessageType;
}

const UserIcon = () => (
  <div className="w-10 h-10 bg-brand-secondary text-white rounded-full flex items-center justify-center flex-shrink-0">
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
  </div>
);

const AiIcon = () => (
  <div className="w-10 h-10 bg-brand-primary text-white rounded-full flex items-center justify-center flex-shrink-0">
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
  </div>
);

const SourceList: React.FC<{ sources: Source[] }> = ({ sources }) => {
  return (
    <ul className="space-y-2">
      {sources.map((source, index) => (
        <li key={index}>
          <a
            href={source.uri}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start p-2 rounded-lg bg-gray-200/50 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors group"
            title={source.uri}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-brand-secondary dark:text-brand-light mr-2.5 mt-1 flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
            <span className="text-sm font-medium text-blue-700 dark:text-blue-400 group-hover:underline">
              {source.title}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
};

const Message: React.FC<MessageProps> = ({ message }) => {
  const [copyState, setCopyState] = useState<'idle' | 'success' | 'error'>('idle');
  const [isSourcesOpen, setIsSourcesOpen] = useState(false);
  const isUser = message.sender === 'user';
  const hasSources = !isUser && message.sources && message.sources.length > 0;

  const handleCopy = useCallback(() => {
    if (isUser) return;

    const sourcesText = (message.sources && message.sources.length > 0)
      ? `\n\n---\n**Sources:**\n${message.sources.map(s => `* [${s.title}](${s.uri})`).join('\n')}`
      : '';

    const textToCopy = `${message.text}${sourcesText}`;

    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopyState('success');
      setTimeout(() => setCopyState('idle'), 2000);
    }).catch(err => {
      console.error('Failed to copy text: ', err);
      setCopyState('error');
      setTimeout(() => setCopyState('idle'), 2000);
    });
  }, [isUser, message.text, message.sources]);


  const containerClasses = isUser ? 'flex justify-end' : 'flex justify-start';
  const bubbleClasses = isUser 
    ? 'bg-user-bg text-gray-800 dark:bg-brand-secondary dark:text-white' 
    : 'bg-ai-bg text-gray-800 dark:bg-gray-700 dark:text-gray-200';
  const orderClasses = isUser ? 'order-2' : 'order-2';

  const tooltips = {
    idle: "Copy message and sources",
    success: "Copied!",
    error: "Copy failed",
  };

  return (
    <div className={`${containerClasses} items-start space-x-3`}>
      {isUser ? <UserIcon /> : <AiIcon />}
      <div className={`relative p-4 rounded-xl shadow-sm max-w-lg lg:max-w-2xl ${bubbleClasses} ${orderClasses}`}>
        {!isUser && (
          <button
            type="button"
            onClick={handleCopy}
            className="absolute top-2 right-2 p-1.5 rounded-full text-gray-500 bg-gray-200/50 dark:bg-gray-600/50 dark:text-gray-300 hover:bg-gray-200/80 dark:hover:bg-gray-600/80 focus:outline-none focus:ring-2 focus:ring-brand-secondary transition-all duration-200"
            aria-label={tooltips[copyState]}
            title={tooltips[copyState]}
          >
            {copyState === 'success' ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            ) : copyState === 'error' ? (
               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-600 dark:text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            )}
          </button>
        )}
        <div className="prose prose-sm max-w-none prose-p:my-2 prose-headings:my-3 pr-10 dark:prose-invert prose-a:text-blue-600 dark:prose-a:text-blue-400">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {message.text}
          </ReactMarkdown>
        </div>
        
        {!isUser && (
          <div className="mt-4 border-t border-gray-200 dark:border-gray-600 pt-3">
            {hasSources ? (
              <>
                <button
                  type="button"
                  onClick={() => setIsSourcesOpen(!isSourcesOpen)}
                  className="flex items-center justify-between w-full text-left p-1 -m-1 rounded-md hover:bg-gray-200/50 dark:hover:bg-gray-600/50 focus:outline-none focus:ring-2 focus:ring-brand-secondary transition-colors"
                  aria-expanded={isSourcesOpen}
                  aria-controls={`sources-${message.id}`}
                >
                  <h4 className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                    {message.sources!.length} {message.sources!.length > 1 ? 'Sources' : 'Source'}
                  </h4>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className={`h-5 w-5 text-gray-500 dark:text-gray-400 transition-transform duration-300 ${isSourcesOpen ? 'rotate-180' : ''}`}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>

                <div
                  id={`sources-${message.id}`}
                  className={`sources-collapsible ${isSourcesOpen ? 'open' : ''}`}
                >
                  <div className="pt-2">
                     <div className="max-h-60 overflow-y-auto pr-2">
                        <SourceList sources={message.sources || []} />
                     </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="p-1 -m-1">
                <h4 className="text-sm font-semibold text-gray-400 dark:text-gray-500 italic">
                  No sources were cited for this response.
                </h4>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Message;