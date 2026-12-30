 import React from 'react';
import styles from './Navbar.module.css';

import hireMeStrip from '../../assets/illustrations/decorations/hire-me-strip.svg';
import hireMeTab from '../../assets/illustrations/decorations/hire-me-tab.svg';

function HireMeTab() {
  return (
    <div className={styles.hireMeContainer}>
      <img
        src={hireMeStrip}
        alt=""
        aria-hidden="true"
        className={styles.hireMeStrip}
      />

      <div className={styles.hireMeMovingTab}>
        <img
          src={hireMeTab}
          alt=""
          aria-hidden="true"
          className={styles.hireMeImage}
        />

        <a
          href="#contact"
          className={styles.hireMeLink}
          aria-label="Entre em contato"
        />
      </div>
    </div>
  );
}

export default HireMeTab;
