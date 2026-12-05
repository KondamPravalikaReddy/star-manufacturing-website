import React from 'react';
import styles from './Contact.module.css';
export default function Contact() {
  return (
    <section className={styles.contact} id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title">Start a conversation</h2>
      <p>Prepare your project requirements. Discuss materials, quantities and timelines.</p>
      <a href="/enquiry.html">View enquiry guide</a>
    </section>
  );
}
