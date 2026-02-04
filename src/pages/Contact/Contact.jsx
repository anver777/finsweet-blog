import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section className="contact">
      <div className="container contact__container">
        <div className="contact__header">
          <p className="contact__subtitle">CONTACT US</p>
          <h1 className="contact__title">Let’s Start a Conversation</h1>
          <p className="contact__desc">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore <br /> et dolore magna aliqua. Ut enim ad minim.
          </p>
        </div>

        <div className="contact__info">
          <div className="contact__info-column">
            <span className="contact__info-label">Working hours</span>
            <div className="contact__info-divider"></div>
            <p className="contact__info-text">Monday To Friday</p>
            <p className="contact__info-text">9:00 AM to 8:00 PM</p>
            <p className="contact__info-subtext">Our Support Team is available 24/7</p>
          </div>
          <div className="contact__info-column">
            <span className="contact__info-label">Contact Us</span>
            <div className="contact__info-divider"></div>
            <p className="contact__info-text">020 7993 2905</p>
            <p className="contact__info-subtext">hello@finsweet.com</p>
          </div>
        </div>

        <form className="contact__form">
          <input type="text" placeholder="Full Name" className="contact__input" />
          <input type="email" placeholder="Your Email" className="contact__input" />
          <select className="contact__input contact__select">
            <option value="">Query Related</option>
            <option value="1">Technical</option>
            <option value="2">Sales</option>
          </select>
          <textarea placeholder="Message" className="contact__textarea"></textarea>
          <button type="submit" className="contact__btn">Send Message</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;