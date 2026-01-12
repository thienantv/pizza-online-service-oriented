import React, { useState, useContext, useRef, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import './ChatButton.css';

export default function ChatButton() {
  const { user } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 'intro', noi_dung: 'Xin chào! 👋 Có gì tôi có thể giúp bạn?', la_nguoi_dung: 0, tao_luc: new Date() }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const noi_dung = inputValue.trim();

    setInputValue('');
    setIsLoading(true);

    try {
      // Add user message optimistically
      setMessages(prev => [...prev, {
        id: Date.now(),
        noi_dung,
        la_nguoi_dung: 1,
        tao_luc: new Date()
      }]);

      // Send to backend
      const response = await fetch('/api/messages/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: user?.id || null,
          email_nguoi_gui: user?.email || null,
          noi_dung,
          ten_nguoi_gui: user?.ten || 'Guest'
        })
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      // Add support response after a short delay (simulated)
      setTimeout(() => {
        setMessages(prev => [...prev, {
          id: Date.now(),
          noi_dung: 'Cảm ơn bạn đã gửi tin nhắn. Đội hỗ trợ sẽ trả lời bạn trong thời gian sớm nhất!',
          la_nguoi_dung: 0,
          tao_luc: new Date()
        }]);
      }, 1000);
    } catch (err) {
      console.error('Error sending message:', err);
      setMessages(prev => [...prev, {
        id: Date.now(),
        noi_dung: 'Lỗi gửi tin nhắn. Vui lòng thử lại.',
        la_nguoi_dung: 0,
        tao_luc: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="chat-button-container">
      <button
        className="chat-button"
        onClick={() => setIsOpen(!isOpen)}
        title="Hỗ trợ"
      >
        💬
      </button>

      {isOpen && (
        <div className="chat-popup">
          <div className="chat-header">
            <h4>Hỗ trợ khách hàng</h4>
            <button onClick={() => setIsOpen(false)}>×</button>
          </div>

          <div className="chat-messages" ref={messagesEndRef}>
            {messages.map((msg) => (
              <div key={msg.id} className={`message ${msg.la_nguoi_dung ? 'user' : 'support'}`}>
                <div className="message-content">{msg.noi_dung}</div>
                <div className="message-time">
                  {new Date(msg.tao_luc).toLocaleTimeString('vi-VN', { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSendMessage} className="chat-input-form">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Nhập tin nhắn..."
              disabled={isLoading}
            />
            <button type="submit" disabled={isLoading}>
              {isLoading ? '...' : 'Gửi'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
