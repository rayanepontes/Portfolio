import React from 'react';
import styles from './Navbar.module.css';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

function NavLinks() {
  return (
    <nav className={styles.navigation} aria-label="Navegação principal">
      <ul className={styles.navList}>
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default NavLinks;
