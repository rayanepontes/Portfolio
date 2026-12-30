import React from 'react';
import styles from './Navbar.module.css';

import NavLinks from './NavLinks.jsx';
import HireMeTab from './HireMeTab.jsx';

import logo from '../../assets/illustrations/decorations/logo.svg';

function Navbar() {
  return (
    <header className={styles.header}>
      <a href="#home" className={styles.logoLink} aria-label="Rayane Pontes - início">
        <img src={logo} alt="Rayane Pontes" className={styles.logo} />
      </a>

      <NavLinks />

      <HireMeTab />
    </header>
  );
}

export default Navbar;
