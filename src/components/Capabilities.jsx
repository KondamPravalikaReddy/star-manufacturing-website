import React from 'react';
import styles from './Capabilities.module.css';
const items = [
  { number: '01', title: 'Precision components', description: 'CNC machining and repeatable component production.' },
  { number: '02', title: 'Assembly support', description: 'Subassembly planning and coordinated production support.' },
  { number: '03', title: 'Quality processes', description: 'Inspection planning and clear production documentation.' },
];
export default function Capabilities() {
  return (
    <section className={styles.section} id="capabilities" aria-labelledby="capabilities-title">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>OUR CAPABILITIES</p>
        <h2 id="capabilities-title">Support at every stage</h2>
        <div className={styles.cards}>
          {items.map(item => <article className={styles.card} key={item.number}>
            <p className={styles.number}>{item.number}</p>
            <h3>{item.title}</h3>
            <p className={styles.description}>{item.description}</p>
          </article>)}
        </div>
      </div>
    </section>
  );
}
