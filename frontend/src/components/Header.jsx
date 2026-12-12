import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from 'reactstrap';

const Header = () => {
  return (
    <header className="border-bottom py-4 bg-white">
      <Container className="text-center">
        <Link to="/" className="text-decoration-none text-dark">
          <h1 className="display-5 fw-bold mb-1">Mode for Modes</h1>
        </Link>
        <p className="text-muted small mb-0">
          All News and No Lifestyles
        </p>
      </Container>
    </header>
  );
};

export default Header;
