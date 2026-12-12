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
} from 'reactstrap';

const TopBar = ({ currentUser, onLogin, onLogout }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [isRegisterMode, setIsRegisterMode] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const toggleModal = () => {
    setModalOpen(!modalOpen);
  };

  const switchMode = (register) => {
    setIsRegisterMode(register);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const displayName = isRegisterMode && name.trim() ? name.trim() : email.split('@')[0];

    onLogin({
      name: displayName,
      email,
    });

    // Clear fields and close modal immediately
    setName('');
    setEmail('');
    setPassword('');
    setModalOpen(false);
  };

  return (
    <>
      {/* Slim Top Utility Bar */}
      <Navbar color="light" light className="border-bottom py-1">
        <Container className="d-flex justify-content-between align-items-center flex-wrap gap-2">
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

            {/* Gated Writer CMS Links (Only visible when logged in) */}
            {currentUser && (
              <>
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
              </>
            )}
          </Nav>

          {/* Right-side Auth Controls */}
          <div className="d-flex align-items-center gap-2">
            {currentUser ? (
              <>
                <span className="small text-muted">
                  Signed in as <strong className="text-dark">{currentUser.name}</strong>
                </span>
                <Button
                  color="outline-secondary"
                  size="sm"
                  className="py-0 px-2"
                  style={{ fontSize: '0.8rem', height: '26px' }}
                  onClick={onLogout}
                >
                  Logout
                </Button>
              </>
            ) : (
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
            )}
          </div>
        </Container>
      </Navbar>

      {/* Login / Create Account Modal */}
      <Modal isOpen={modalOpen} toggle={toggleModal} centered>
        <ModalHeader toggle={toggleModal}>
          {isRegisterMode ? 'Create Writer Account' : 'Writer & Staff Login'}
        </ModalHeader>
        <ModalBody>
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
                placeholder="writer@dailychronicle.com"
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
              {isRegisterMode ? 'Create Account & Sign In' : 'Sign In'}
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
