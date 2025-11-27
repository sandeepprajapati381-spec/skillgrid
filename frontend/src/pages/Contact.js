import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock form submission
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <div className="contact-page">
      <div className="container">
        {/* Page Header */}
        <div className="page-header">
          <h1 className="hero-medium">Get in Touch</h1>
          <p className="body-large">
            Have questions about our books or pedagogy? We'd love to hear from you.
          </p>
        </div>

        <div className="contact-layout">
          {/* Contact Form */}
          <div className="contact-form-section">
            {submitted ? (
              <div className="form-success">
                <div className="success-icon">
                  <Send size={32} strokeWidth={1} />
                </div>
                <h3 className="heading-3">Message Sent!</h3>
                <p className="body-regular">
                  Thank you for reaching out. We'll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-field">
                  <label className="form-label">Name *</label>
                  <input
                    type="text"
                    name="name"
                    className="form-input"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-field">
                  <label className="form-label">Email *</label>
                  <input
                    type="email"
                    name="email"
                    className="form-input"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-field">
                  <label className="form-label">Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    className="form-input"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-field">
                  <label className="form-label">Message *</label>
                  <textarea
                    name="message"
                    className="form-input form-textarea"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={6}
                    required
                  />
                </div>

                <button type="submit" className="btn-primary">
                  Send Message
                  <Send size={16} />
                </button>
              </form>
            )}
          </div>

          {/* Contact Information */}
          <div className="contact-info-section">
            <div className="contact-info-card">
              <h3 className="heading-3">Contact Information</h3>
              
              <div className="contact-info-item">
                <div className="info-icon">
                  <Mail size={20} strokeWidth={1} />
                </div>
                <div>
                  <p className="info-label">Email</p>
                  <a href="mailto:hello@think.edu" className="info-value">
                    hello@think.edu
                  </a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="info-icon">
                  <Phone size={20} strokeWidth={1} />
                </div>
                <div>
                  <p className="info-label">Phone</p>
                  <a href="tel:+919876543210" className="info-value">
                    +91 98765 43210
                  </a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="info-icon">
                  <MapPin size={20} strokeWidth={1} />
                </div>
                <div>
                  <p className="info-label">Office</p>
                  <p className="info-value">
                    Think Educational Publishing<br />
                    123 Education Street<br />
                    Mumbai, Maharashtra 400001<br />
                    India
                  </p>
                </div>
              </div>
            </div>

            <div className="contact-info-card">
              <h3 className="heading-3">Business Hours</h3>
              <div className="business-hours">
                <div className="hours-row">
                  <span>Monday - Friday</span>
                  <span>9:00 AM - 6:00 PM</span>
                </div>
                <div className="hours-row">
                  <span>Saturday</span>
                  <span>10:00 AM - 4:00 PM</span>
                </div>
                <div className="hours-row">
                  <span>Sunday</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>

            <div className="contact-info-card">
              <h3 className="heading-3">Support</h3>
              <p className="body-regular">
                For order-related queries, shipping information, or bulk orders,
                please email us at <a href="mailto:support@think.edu">support@think.edu</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
