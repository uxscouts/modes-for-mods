import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, CardBody, Button } from 'reactstrap';

const AboutUs = () => {
  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col lg="9">
          {/* Intro Section */}
          <div className="mb-5 border-bottom pb-4">
            <h1 className="display-5 fw-bold mb-3">About The Daily Chronicle</h1>
            <p className="lead text-muted">
              Independent, data-driven journalism covering the breakthroughs shaping science, technology, and global sustainability.
            </p>
          </div>

          {/* Editorial Mission */}
          <Row className="mb-5 gy-4">
            <Col md="6">
              <h4 className="fw-bold">Our Mission</h4>
              <p className="text-secondary lh-lg">
                Founded to cut through the noise of fast-moving headlines, The Daily Chronicle pairs deep subject-matter reporting with clear, accessible storytelling. Every piece is vetted for accuracy and written for curious readers.
              </p>
            </Col>
            <Col md="6">
              <h4 className="fw-bold">Editorial Standards</h4>
              <p className="text-secondary lh-lg">
                Our newsroom operates with strict editorial independence. We rely on primary research, peer-reviewed studies, and on-the-ground reporting—never sponsored content disguised as news.
              </p>
            </Col>
          </Row>

          {/* Newsroom Highlights */}
          <Row className="mb-5 g-3 text-center">
            <Col md="4">
              <Card className="h-100 border-0 bg-light">
                <CardBody className="py-4">
                  <h2 className="fw-bold text-primary mb-1">100+</h2>
                  <div className="small text-uppercase fw-semibold text-muted">
                    In-Depth Reports
                  </div>
                </CardBody>
              </Card>
            </Col>
            <Col md="4">
              <Card className="h-100 border-0 bg-light">
                <CardBody className="py-4">
                  <h2 className="fw-bold text-primary mb-1">6</h2>
                  <div className="small text-uppercase fw-semibold text-muted">
                    Dedicated Beats
                  </div>
                </CardBody>
              </Card>
            </Col>
            <Col md="4">
              <Card className="h-100 border-0 bg-light">
                <CardBody className="py-4">
                  <h2 className="fw-bold text-primary mb-1">100%</h2>
                  <div className="small text-uppercase fw-semibold text-muted">
                    Independent Coverage
                  </div>
                </CardBody>
              </Card>
            </Col>
          </Row>

          {/* Call to Action */}
          <div className="bg-dark text-light p-4 rounded d-flex justify-content-between align-items-center flex-wrap gap-3">
            <div>
              <h5 className="fw-bold mb-1">Have a tip or story pitch?</h5>
              <p className="small text-secondary mb-0">
                Our editors review reader tips and freelance pitches daily.
              </p>
            </div>
            <Button tag={Link} to="/contact" color="light" size="sm" className="px-4">
              Contact the Newsroom
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default AboutUs;
