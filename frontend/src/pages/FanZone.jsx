import React, { useState, useEffect } from "react";

import "../styles/fanzone.css";

import { ArrowLeft, Heart, Send, MessageCircle, User, Calendar, Star } from "lucide-react";


function FanZone() {
  const [messages, setMessages] = useState([]);
  const [form, setForm] = useState({ nom: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [submitLoading, setSubmitLoading] = useState(false);

  // Fetch messages on mount
  useEffect(() => {
    setLoading(true);
    fetch("http://localhost:5000/api/messages")
      .then(res => {
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        return res.json();
      })
      .then(data => {
        setMessages(data);
        setError(null);
      })
      .catch(err => {
        console.error('Error fetching messages:', err);
        setError('Erreur lors du chargement des messages : ' + err.message);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (form.nom.trim() && form.message.trim()) {
      setSubmitLoading(true);
      const messageData = { name: form.nom, message: form.message };
      fetch("http://localhost:5000/api/messages", {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(messageData),
      })
        .then(res => {
          if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
          return res.json();
        })
        .then(newMessage => {
          setMessages([newMessage, ...messages]);
          setForm({ nom: "", message: "" });
          setError(null);
        })
        .catch(err => {
          console.error('Error submitting message:', err);
          setError('Erreur lors de l\'envoi du message : ' + err.message);
        })
        .finally(() => setSubmitLoading(false));
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "Récemment";
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getMessageStats = () => {
    return {
      total: messages.length,
      recent: messages.filter(msg => {
        if (!msg.createdAt) return false;
        const messageDate = new Date(msg.createdAt);
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        return messageDate > weekAgo;
      }).length
    };
  };

  const stats = getMessageStats();

  return (
    <div className="fanzone-container">
      

      <div className="fanzone-content">
        {/* Header */}
        <div className="header">
          <button 
            onClick={() => window.history.back()}
            className="back-button"
          >
            <ArrowLeft className="back-icon" />
            <span>Retour</span>
          </button>
        </div>

        {/* Title Section */}
        <div className="title-section">
          <div className="title-icon">
            <Heart className="icon pulse" />
          </div>
          <h1 className="main-title">Espace Fan</h1>
          <p className="subtitle">Livre d'or du club</p>
          <div className="title-underline"></div>
          
          {/* Stats */}
          <div className="stats-container">
            <div className="stat-item">
              <MessageCircle className="stat-icon" />
              <span className="stat-number">{stats.total}</span>
              <span className="stat-label">Messages</span>
            </div>
            <div className="stat-item">
              <Star className="stat-icon" />
              <span className="stat-number">{stats.recent}</span>
              <span className="stat-label">Cette semaine</span>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="error-message">
            <span className="error-icon">⚠️</span>
            {error}
          </div>
        )}

        {/* Message Form */}
        <div className="form-container">
          <div className="form-header">
            <h2>Laissez votre message de soutien</h2>
            <p>Encouragez notre équipe et partagez votre passion !</p>
          </div>
          
          <form className="fanzone-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <div className="input-wrapper">
                <User className="input-icon" />
                <input
                  type="text"
                  name="nom"
                  placeholder="Votre nom ou pseudo"
                  value={form.nom}
                  onChange={handleChange}
                  required
                  className="form-input"
                  maxLength="50"
                />
              </div>
            </div>

            <div className="form-group">
              <div className="textarea-wrapper">
                <MessageCircle className="textarea-icon" />
                <textarea
                  name="message"
                  placeholder="Votre message de soutien, encouragements, souvenirs..."
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="form-textarea"
                  maxLength="500"
                />
                <div className="char-count">
                  {form.message.length}/500
                </div>
              </div>
            </div>

            <button 
              type="submit" 
              className={`submit-button ${submitLoading ? 'loading' : ''}`}
              disabled={submitLoading}
            >
              {submitLoading ? (
                <>
                  <div className="spinner"></div>
                  <span>Envoi en cours...</span>
                </>
              ) : (
                <>
                  <Send className="button-icon" />
                  <span>Publier mon message</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Messages Section */}
        <div className="messages-section">
          <div className="messages-header">
            <h2>Messages des supporters</h2>
            <div className="messages-count">{messages.length} message{messages.length !== 1 ? 's' : ''}</div>
          </div>

          {loading && (
            <div className="loading-container">
              <div className="spinner"></div>
              <span className="loading-text">Chargement des messages...</span>
            </div>
          )}

          {!loading && messages.length === 0 && !error && (
            <div className="empty-state">
              <MessageCircle className="empty-icon" />
              <h3>Aucun message pour l'instant</h3>
              <p>Soyez le premier supporter à laisser un message d'encouragement !</p>
            </div>
          )}

          <div className="messages-grid">
            {messages.map((msg, index) => (
              <div 
                className="message-card" 
                key={msg._id}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="message-header">
                  <div className="message-author">
                    <div className="author-avatar">
                      {msg.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="author-info">
                      <span className="author-name">{msg.name}</span>
                      <span className="message-date">
                        <Calendar className="date-icon" />
                        {formatDate(msg.createdAt)}
                      </span>
                    </div>
                  </div>
                  <div className="message-badge">
                    <Heart className="badge-icon" />
                  </div>
                </div>
                
                <div className="message-content">
                  <p>{msg.message}</p>
                </div>
                
                <div className="message-footer">
                  <div className="support-badge">
                    ⚽ Supporter GSB
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default FanZone;