import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'reactstrap';

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-5 mt-auto">
      <Container>
        <Row className="gy-4">
          <Col md="5">
            <h5 className="fw-bold">The Daily Chronicle</h5>
            <p className="text-secondary small mb-0">
              Independent reporting on global technology, environmental breakthroughs, and scientific discovery.
            </p>
          </Col>
          <Col md="3">
            <h6 className="text-uppercase fw-semibold small text-secondary">Sections</h6>
            <ul className="list-unstyled small mb-0">
              <li><Link to="/" className="text-light text-decoration-none">Technology</Link></li>
              <li><Link to="/" className="text-light text-decoration-none">Science</Link></li>
              <li><Link to="/" className="text-light text-decoration-none">Environment</Link></li>
              <li><Link to="/" className="text-light text-decoration-none">Business</Link></li>
            </ul>
          </Col>
          <Col md="4">
            <h6 className="text-uppercase fw-semibold small text-secondary">About</h6>
            <ul className="list-unstyled small mb-0">
              <li><Link to="/" className="text-light text-decoration-none">Editorial Standards</Link></li>
              <li><Link to="/" className="text-light text-decoration-none">Contact Newsroom</Link></li>
              <li><Link to="/" className="text-light text-decoration-none">Privacy Policy</Link></li>
            </ul>
          </Col>
        </Row>
        <hr className="border-secondary my-4" />
        <div className="d-flex justify-content-between align-items-center small text-secondary flex-wrap">
          <span>&copy; {new Date().getFullYear()} The Daily Chronicle. All rights reserved.</span>
          <span>Built with React &amp; Reactstrap</span>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
