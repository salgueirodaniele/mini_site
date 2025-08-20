import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => (
  <header style={styles.header}>
    <h1>Meu Mini Site</h1>
    <nav>
      <Link to="/" style={styles.link}>Home</Link>
      <Link to="/contato" style={styles.link}>Contato</Link>
    </nav>
  </header>
);

const styles = {
  header: {
    backgroundColor: '#333',
    color: '#fff',
    padding: '1rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  link: {
    color: '#fff',
    marginLeft: '1rem',
    textDecoration: 'none'
  }
};

export default Header;

