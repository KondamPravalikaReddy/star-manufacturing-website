import React from 'react';
import styles from './Footer.module.css';
export default function Footer() {
  return <footer className={styles.footer}>
    <p className={styles.brand}>STAR MANUFACTURING</p>
    <p>Manufacturing Unit India</p>
    <a href="#top">Back to top</a>
  </footer>;
}
