import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Container,
  Navbar,
  Nav,
  NavItem,
  NavLink,
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  Form,
  FormGroup,
  Label,
  Input,
  Alert,
} from 'reactstrap';

const TopBar = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState('');

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const toggleModal = () => {
    setModalOpen(!modalOpen);
    setSubmittedMessage('');
  };

  const switchMode = (register) => {
    setIsRegisterMode(register);
    setSubmittedMessage('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isRegisterMode) {
      setSubmittedMessage(`Account created for ${name || email}!`);
    } else {
      setSubmittedMessage(`Welcome back, ${email}!`);
    }
  };

  return (
    <>
      {/* Slim Top Utility Bar */}
      <Navbar color="light" light className="border-bottom py-1">
        <Container className="d-flex justify-content-between align-items-center">


        <Nav className="d-flex flex-row gap-3 small align-items-center">
          <NavItem>
            <NavLink tag={Link} to="/about" className="p-0 text-muted">
              About Us
            </NavLink>
          </NavItem>
          <NavItem>
            <NavLink tag={Link} to="/contact" className="p-0 text-muted">
              Contact
            </NavLink>
          </NavItem>
          <span className="text-muted">|</span>
          <NavItem>
            <NavLink tag={Link} to="/write" className="p-0 fw-semibold text-primary">
              Write Article
            </NavLink>
          </NavItem>
          <NavItem>
            <NavLink tag={Link} to="/manage" className="p-0 fw-semibold text-dark">
              Manage Articles
            </NavLink>
          </NavItem>
        </Nav>


          <Button
            color="dark"
            size="sm"
            className="py-0 px-3"
            style={{ fontSize: '0.8rem', height: '26px' }}
            onClick={() => {
              switchMode(false);
              toggleModal();
            }}
          >
            Login
          </Button>
        </Container>
      </Navbar>

      {/* Login / Create Account Modal */}
      <Modal isOpen={modalOpen} toggle={toggleModal} centered>
        <ModalHeader toggle={toggleModal}>
          {isRegisterMode ? 'Create an Account' : 'Member Login'}
        </ModalHeader>
        <ModalBody>
          {submittedMessage && (
            <Alert color="success" className="py-2 small">
              {submittedMessage}
            </Alert>
          )}

          <Form onSubmit={handleSubmit}>
            {isRegisterMode && (
              <FormGroup>
                <Label for="authName" className="small fw-semibold">
                  Full Name
                </Label>
                <Input
                  id="authName"
                  type="text"
                  placeholder="Jane Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </FormGroup>
            )}

            <FormGroup>
              <Label for="authEmail" className="small fw-semibold">
                Email Address
              </Label>
              <Input
                id="authEmail"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </FormGroup>

            <FormGroup>
              <Label for="authPassword" className="small fw-semibold">
                Password
              </Label>
              <Input
                id="authPassword"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </FormGroup>

            <Button color="primary" block className="w-100 mt-3" type="submit">
              {isRegisterMode ? 'Create Account' : 'Sign In'}
            </Button>
          </Form>

          <hr className="my-3" />

          <div className="text-center small">
            {isRegisterMode ? (
              <>
                Already have an account?{' '}
                <Button
                  color="link"
                  size="sm"
                  className="p-0 align-baseline text-decoration-none"
                  onClick={() => switchMode(false)}
                >
                  Login here
                </Button>
              </>
            ) : (
              <>
                Don&apos;t have an account?{' '}
                <Button
                  color="link"
                  size="sm"
                  className="p-0 align-baseline text-decoration-none"
                  onClick={() => switchMode(true)}
                >
                  Create Account
                </Button>
              </>
            )}
          </div>
        </ModalBody>
      </Modal>
    </>
  );
};

export default TopBar;
