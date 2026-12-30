import React from 'react';
import styles from './HomePage.module.css';
import HeroSection from '../sections/hero/HeroSection.jsx';
import Navbar from '../components/Header/Navbar.jsx';


function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        <section id="home" style={{ minHeight: '100vh' }}>
        </section> 

        <section id="about" style={{ minHeight: '100vh' }}>
        </section>

        <section id="skills" style={{ minHeight: '100vh' }}>
        </section>

        <section id="projects" style={{ minHeight: '100vh' }}>
        </section>

        <section id="contact" style={{ minHeight: '100vh' }}>
        </section>
      </main>
    </>
  );
}
export default HomePage;

