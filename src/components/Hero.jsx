import React from 'react';
import styles from './Hero.module.css';
export default function Hero() {
  return (
    <section className={styles.hero} id="home" aria-labelledby="hero-title">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>BUILT FOR INDUSTRY</p>
          <h1 id="hero-title">Manufacturing built around your next challenge.</h1>
          <p className={styles.description}>Explore practical production support for components, assemblies and quality-focused workflows.</p>
          <a className={styles.cta} href="#capabilities">Explore capabilities</a>
        </div>
        <img className={styles.illustration} src="/assets/manufacturing.svg" alt="Isometric illustration of a manufacturing press" />
      </div>
    </section>
  );
}
