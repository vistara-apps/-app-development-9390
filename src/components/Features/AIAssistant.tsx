import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Loader2 } from 'lucide-react';
import Card from '../UI/Card';
import { ChatMessage } from '../../types';

const mockInitialMessages: ChatMessage[] = [
  {
    id: '1',
    role: 'system',
    content: 'Hello! I\'m your AI Settlement Assistant. I can help you with any questions about settling in the US - from getting documents to understanding local culture. What would you like to know?',
    timestamp: new Date().toISOString(),
  },
];

const mockResponses: Record<string, string> = {
  'ssn': 'To get your Social Security Number (SSN), you need to visit a Social Security office with your passport, I-94 arrival record, and employment authorization document. The process typically takes 2-3 weeks. You can only apply after you\'ve been in the US for at least 10 days.',
  'bank': 'For opening a bank account, I recommend Chase, Bank of America, or Capital One as they\'re immigrant-friendly. You\'ll need your SSN (or ITIN), passport, and proof of address. Some banks accept foreign credit history.',
  'driver': 'Getting a driver\'s license varies by state. In California, you need your SSN, passport, I-94, proof of residency, and to pass written and driving tests. Study the DMV handbook and consider taking practice tests online.',
  'credit': 'To build credit from scratch: 1) Get a secured credit card, 2) Use it for small purchases, 3) Pay the full balance monthly, 4) Keep utilization below 30%. Consider becoming an authorized user on someone else\'s account.',
  'apartment': 'For apartment hunting: use websites like Apartments.com, Zillow, or Craigslist. You\'ll need proof of income (3x rent), credit report, references, and first/last month\'s rent plus security deposit. Consider getting a guarantor if you have no US credit history.',
};

export default function AIAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>(mockInitialMessages);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: inputMessage,
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const lowerInput = inputMessage.toLowerCase();
      let response = 'I understand you\'re asking about settling in the US. Could you be more specific about what you need help with? For example, I can help with:\n\n• Getting documents (SSN, driver\'s license)\n• Opening bank accounts\n• Finding housing\n• Understanding workplace culture\n• Building credit history';

      // Simple keyword matching for demo
      if (lowerInput.includes('ssn') || lowerInput.includes('social security')) {
        response = mockResponses.ssn;
      } else if (lowerInput.includes('bank') || lowerInput.includes('account')) {
        response = mockResponses.bank;
      } else if (lowerInput.includes('driver') || lowerInput.includes('license')) {
        response = mockResponses.driver;
      } else if (lowerInput.includes('credit') || lowerInput.includes('card')) {
        response = mockResponses.credit;
      } else if (lowerInput.includes('apartment') || lowerInput.includes('housing') || lowerInput.includes('rent')) {
        response = mockResponses.apartment;
      }

      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date().toISOString(),
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsLoading(false);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-12rem)] flex flex-col">
      <div className="mb-lg">
        <h2 className="text-xl font-semibold text-text">AI Settlement Assistant</h2>
        <p className="text-sm text-text-muted mt-1">
          Ask me anything about settling in the US. I'm here to help 24/7!
        </p>
      </div>

      {/* Chat Messages */}
      <Card className="flex-1 flex flex-col">
        <div className="flex-1 overflow-y-auto p-lg space-y-lg">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] flex ${
                  message.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                } items-start space-x-sm`}
              >
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                    message.role === 'user'
                      ? 'bg-primary text-white'
                      : 'bg-accent text-white'
                  }`}
                >
                  {message.role === 'user' ? (
                    <User className="w-4 h-4" />
                  ) : (
                    <Bot className="w-4 h-4" />
                  )}
                </div>
                <div
                  className={`px-lg py-sm rounded-lg ${
                    message.role === 'user'
                      ? 'bg-primary text-white'
                      : 'bg-bg-secondary text-text'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  <p className={`text-xs mt-sm ${
                    message.role === 'user' ? 'text-blue-200' : 'text-text-muted'
                  }`}>
                    {new Date(message.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex justify-start">
              <div className="flex items-start space-x-sm">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-bg-secondary px-lg py-sm rounded-lg">
                  <div className="flex items-center space-x-sm">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span className="text-sm text-text-muted">AI is thinking...</span>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <div className="border-t border-border p-lg">
          <div className="flex space-x-sm">
            <textarea
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything about settling in the US..."
              className="flex-1 p-sm border border-border rounded-md resize-none"
              rows={1}
              style={{ minHeight: '40px', maxHeight: '120px' }}
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || isLoading}
              className="btn-primary px-md py-sm flex items-center justify-center"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          
          {/* Quick Actions */}
          <div className="mt-sm flex flex-wrap gap-sm">
            {[
              'How do I get an SSN?',
              'Best banks for immigrants?',
              'How to build credit?',
              'Finding an apartment?'
            ].map((question, index) => (
              <button
                key={index}
                onClick={() => setInputMessage(question)}
                className="text-xs bg-bg-secondary hover:bg-border text-text-muted px-sm py-xs rounded transition-colors"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}