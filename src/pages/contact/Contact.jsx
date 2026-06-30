import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section className="contact-page">
      <div className="contact-container">
        <h1>Get In Touch</h1>
        <p>I'm currently looking for new opportunities or collaborations. Feel free to reach out!</p>
        
        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="5" required></textarea>
          <button type="submit" className="submit-btn">Send Message</button>
        </form>

        <div className="contact-info">
          <h3>Let's Connect</h3>
          <p>Email: amir@example.com</p>
          <p>Location: Lahore, Pakistan</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;