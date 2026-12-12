import React, { useState } from 'react';
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Form,
  FormGroup,
  Label,
  Input,
  Button,
  Alert,
} from 'reactstrap';

const Contact = () => {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [department, setDepartment] = useState('Editorial & Story Tips');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setSenderName('');
    setSenderEmail('');
    setMessage('');
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col lg="9">
          <div className="mb-5 border-bottom pb-3">
            <h1 className="display-5 fw-bold mb-2">Contact Us</h1>
            <p className="lead text-muted mb-0">
              Reach out to our editors, submit a news tip, or send general inquiries.
            </p>
          </div>

          <Row className="gy-4">
            {/* Contact Form */}
            <Col md="7">
              <Card className="shadow-sm border-0">
                <CardBody className="p-4">
                  {sent && (
                    <Alert color="success" className="small">
                      Thank you! Your message has been routed to our {department} desk.
                    </Alert>
                  )}

                  <Form onSubmit={handleSubmit}>
                    <FormGroup>
                      <Label for="contactName" className="small fw-semibold">
                        Your Name
                      </Label>
                      <Input
                        id="contactName"
                        type="text"
                        placeholder="Jane Doe"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        required
                      />
                    </FormGroup>

                    <FormGroup>
                      <Label for="contactEmail" className="small fw-semibold">
                        Email Address
                      </Label>
                      <Input
                        id="contactEmail"
                        type="email"
                        placeholder="you@example.com"
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        required
                      />
                    </FormGroup>

                    <FormGroup>
                      <Label for="contactDept" className="small fw-semibold">
                        Department
                      </Label>
                      <Input
                        id="contactDept"
                        type="select"
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                      >
                        <option value="Editorial & Story Tips">Editorial &amp; Story Tips</option>
                        <option value="Corrections & Fact-Checking">Corrections &amp; Fact-Checking</option>
                        <option value="Writer Submissions">Writer Submissions</option>
                        <option value="General Support">General Support</option>
                      </Input>
                    </FormGroup>

                    <FormGroup>
                      <Label for="contactMessage" className="small fw-semibold">
                        Message
                      </Label>
                      <Input
                        id="contactMessage"
                        type="textarea"
                        rows="5"
                        placeholder="How can our newsroom help?"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                      />
                    </FormGroup>

                    <Button type="submit" color="dark" className="px-4">
                      Send Message
                    </Button>
                  </Form>
                </CardBody>
              </Card>
            </Col>

            {/* Newsroom Direct Info */}
            <Col md="5">
              <div className="ps-md-3">
                <h5 className="fw-bold mb-3">Newsroom Desks</h5>

                <div className="mb-3">
                  <div className="fw-semibold small text-uppercase text-muted">Story Tips</div>
                  <div className="text-dark">tips@dailychronicle.example</div>
                </div>

                <div className="mb-3">
                  <div className="fw-semibold small text-uppercase text-muted">Editorial Desk</div>
                  <div className="text-dark">editors@dailychronicle.example</div>
                </div>

                <div className="mb-4">
                  <div className="fw-semibold small text-uppercase text-muted">Main Bureau</div>
                  <div className="text-dark">
                    245 Jay Street, Suite 400<br />
                    Brooklyn, NY 11201
                  </div>
                </div>

                <Card className="border-0 bg-light">
                  <CardBody className="small text-secondary">
                    <strong>Confidential Tips:</strong> For sensitive documents or whistleblower inquiries, please request our encrypted drop instructions via the Editorial Desk.
                  </CardBody>
                </Card>
              </div>
            </Col>
          </Row>
        </Col>
      </Row>
    </Container>
  );
};

export default Contact;
