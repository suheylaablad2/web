import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');
    try {
      
      await new Promise(resolve => setTimeout(resolve, 700));
      setStatus('Message sent — thank you!');
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus('Failed to send — please try again.');
    }
    setTimeout(() => setStatus(''), 2500);
  };

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <h1>Contact Us</h1>
      
      </section>

      <section className="contact-form-section">
        <div className="container">
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" value={formData.name} onChange={handleChange} required />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows={4} value={formData.message} onChange={handleChange} required />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary">Send Message</button>
              {status && <div className="form-status">{status}</div>}
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Contact;