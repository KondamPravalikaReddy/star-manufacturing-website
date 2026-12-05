import React from 'react';
import styles from './App.module.css';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Capabilities from './components/Capabilities.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className={styles.shell} id="top">
      <Header />
      <main>
        <Hero />
        <Capabilities />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
