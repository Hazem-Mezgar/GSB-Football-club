import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { ArrowLeft, Send, Mail, User, MessageSquare, Tag, CheckCircle, AlertCircle } from "lucide-react";
import "../styles/contact.css";

function Contact() {
  const [form, setForm] = useState({
    nom: "",
    email: "",
    objet: "",
    message: "",
  });

  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        "service_sc2qqku",
        "template_n3d3kng",
        form,
        "nCQzaneTO87VSmGYK"
      )
      .then(() => {
        setSent(true);
        setError(false);
        setForm({ nom: "", email: "", objet: "", message: "" });
      })
      .catch((err) => {
        console.error("Erreur EmailJS :", err);
        setError(true);
        setSent(false);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="contact-container">
      {/* Background Effects */}
      <div className="background-effects">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
      </div>
      
      <div className="contact-content">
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

        {/* Main Content */}
        <div className="main-content">
          {/* Title Section */}
          <div className="title-section">
            <div className="title-icon">
              <Mail className="icon" />
            </div>
            <h1 className="main-title">Contactez-nous</h1>
            <p className="subtitle">GSB Football Club</p>
            <div className="title-underline"></div>
          </div>

          {/* Contact Form */}
          <div className="form-container">
            <form className="contact-form" onSubmit={handleSubmit}>
              {/* Name Field */}
              <div className="form-group">
                <div className="input-wrapper">
                  <User className="input-icon" />
                  <input
                    type="text"
                    name="nom"
                    placeholder="Votre nom complet"
                    value={form.nom}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </div>
              </div>

              {/* Email Field */}
              <div className="form-group">
                <div className="input-wrapper">
                  <Mail className="input-icon" />
                  <input
                    type="email"
                    name="email"
                    placeholder="Votre adresse email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </div>
              </div>

              {/* Subject Field */}
              <div className="form-group">
                <div className="input-wrapper">
                  <Tag className="input-icon" />
                  <select
                    name="objet"
                    value={form.objet}
                    onChange={handleChange}
                    required
                    className="form-select"
                  >
                    <option value="">-- Choisissez l'objet de votre message --</option>
                    <option value="info">Demande d'information générale</option>
                    <option value="partenariat">Proposition de partenariat</option>
                    <option value="media">Demande presse/médias</option>
                    <option value="support">Support technique</option>
                    <option value="recrutement">Recrutement / Candidature</option>
                    <option value="autre">Autre demande</option>
                  </select>
                </div>
              </div>

              {/* Message Field */}
              <div className="form-group">
                <div className="textarea-wrapper">
                  <MessageSquare className="textarea-icon" />
                  <textarea
                    name="message"
                    placeholder="Décrivez votre demande en détail..."
                    value={form.message}
                    onChange={handleChange}
                    rows={6}
                    required
                    className="form-textarea"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="form-group">
                <button 
                  type="submit" 
                  className={`submit-button ${loading ? 'loading' : ''}`}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <div className="spinner"></div>
                      <span>Envoi en cours...</span>
                    </>
                  ) : (
                    <>
                      <Send className="button-icon" />
                      <span>Envoyer le message</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Success Message */}
            {sent && (
              <div className="message success-message">
                <CheckCircle className="message-icon" />
                <div className="message-content">
                  <h3>Message envoyé avec succès !</h3>
                  <p>Merci pour votre message. Notre équipe vous répondra dans les plus brefs délais.</p>
                </div>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="message error-message">
                <AlertCircle className="message-icon" />
                <div className="message-content">
                  <h3>Erreur lors de l'envoi</h3>
                  <p>Une erreur est survenue. Veuillez réessayer ou nous contacter directement.</p>
                </div>
              </div>
            )}
          </div>

          {/* Contact Info */}
          <div className="contact-info">
            <div className="info-card">
              <h3>Informations de contact</h3>
              <div className="info-grid">
                <div className="info-item">
                  <Mail className="info-icon" />
                  <div>
                    <span className="info-label">Email</span>
                    <span className="info-value">contact@gsbfc.com</span>
                  </div>
                </div>
                <div className="info-item">
                  <span className="info-icon">📍</span>
                  <div>
                    <span className="info-label">Adresse</span>
                    <span className="info-value">Stade Municipal, Tunis</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;