
import React, { useState } from "react";
import {
  Container,
  Card,
  Form,
  Button,
  InputGroup,
  Alert
} from "react-bootstrap";
import {
  FaLock,
  FaUser,
  FaEye,
  FaEyeSlash,
  FaCheckCircle,
  FaArrowLeft,
  FaKey
} from "react-icons/fa";
import { Link } from "react-router-dom";
import bcrypt from "bcryptjs";

import "bootstrap/dist/css/bootstrap.min.css";
import "../../ForgotPassword.css";

import {
  GetUserEmailbyID,
  UserUpdateLoginService
} from "../services/UserLogin.service";

const ForgotPassword: React.FC = () => {
  const [username, setUsername] = useState("");
  const [isValidUser, setIsValidUser] = useState(false);
  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [password, setPassword] = useState("");
  const [rePassword, setRePassword] = useState("");

  const [message, setMessage] = useState("");
  const [variant, setVariant] = useState<
    "success" | "danger"
  >("danger");

  const handleValidate = async () => {
    setMessage("");
    setIsValidUser(false);
    setVariant("danger");

    const email = username.trim();
    if (!email) {
      setMessage("Please enter your email address.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);
      const result = await GetUserEmailbyID(email);
      if (result.success) {
        setIsValidUser(true);
        setVariant("success");
        setMessage("Email address found. You can create a new password.");
      } else {
        setMessage("No account was found for that email address.");
      }
    } catch {
      setMessage("Unable to check this email address. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    if (password.length < 8) {
      setMessage("Password must be at least 8 characters.");
      return;
    }

    if (password !== rePassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setVariant("danger");
    setLoading(true);

    try {
      const passwordHash = bcrypt.hashSync(password, bcrypt.genSaltSync(11));
      await UserUpdateLoginService.updatePassword(username.trim(), passwordHash);

      setVariant("success");
      setMessage("Password reset successfully.");
      setIsValidUser(false);
      setPassword("");
      setRePassword("");
    } catch {
      setVariant("danger");
      setMessage("Unable to reset password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-page">
      <Container className="forgot-container">
        <Card className="forgot-card">

          <div className="lock-icon">
            <FaLock />
          </div>

          <Card.Body className="forgot-body">

            <h2>Forgot Password?</h2>

            <p className="subtitle">
              Enter your email address to reset your password.
            </p>

            {message && (
              <Alert variant={variant} className="modern-alert">
                {message}
              </Alert>
            )}

            <Form onSubmit={handleSubmit}>

              <Form.Group className="mb-4">
                <Form.Label>Email <span>*</span></Form.Label>

                <InputGroup className="modern-input">
                  <InputGroup.Text>
                    <FaUser />
                  </InputGroup.Text>

                  <Form.Control
                    type="email"
                    placeholder="Enter your email address"
                    value={username}
                    autoComplete="email"
                    onChange={(e) => {
                      setUsername(e.target.value);
                      setIsValidUser(false);
                      setPassword("");
                      setRePassword("");
                      setMessage("");
                      setVariant("danger");
                    }}
                  />
                </InputGroup>
              </Form.Group>

              <Button
                type="button"
                className="validate-btn"
                onClick={handleValidate}
                disabled={loading}
              >
                <FaCheckCircle className="me-2" />
                {loading ? "Validating..." : "Validate"}
              </Button>

              {isValidUser && (
                <div className="password-section">

                  <div className="section-divider">
                    <span>CREATE NEW PASSWORD</span>
                  </div>

                  <Form.Group className="mb-4">
                    <Form.Label>New Password <span>*</span></Form.Label>

                    <InputGroup className="modern-input">
                      <InputGroup.Text>
                        <FaLock />
                      </InputGroup.Text>

                      <Form.Control
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter new password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="new-password"
                      />

                      <InputGroup.Text
                        className="password-toggle"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                      </InputGroup.Text>
                    </InputGroup>
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label>Re-enter Password <span>*</span></Form.Label>

                    <InputGroup className="modern-input">
                      <InputGroup.Text>
                        <FaLock />
                      </InputGroup.Text>

                      <Form.Control
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Re-enter new password"
                        value={rePassword}
                        onChange={(e) => setRePassword(e.target.value)}
                        isInvalid={
                          !!rePassword && password !== rePassword
                        }
                        autoComplete="new-password"
                      />

                      <InputGroup.Text
                        className="password-toggle"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                      >
                        {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                      </InputGroup.Text>
                    </InputGroup>

                    {rePassword && (
                      <small className={
                        password === rePassword
                          ? "text-success"
                          : "text-danger"
                      }>
                        {password === rePassword
                          ? "Passwords match"
                          : "Passwords do not match"}
                      </small>
                    )}
                  </Form.Group>

                  <Button
                    type="submit"
                    className="reset-btn"
                    disabled={
                      loading ||
                      !password ||
                      !rePassword ||
                      password !== rePassword
                    }
                  >
                    <FaKey className="me-2" />
                    {loading ? "Resetting..." : "Reset Password"}
                  </Button>

                </div>
              )}

              <div className="back-login">
                <Link to="/">
                  <FaArrowLeft className="me-2" />
                  Back to Login
                </Link>
              </div>

            </Form>
          </Card.Body>
        </Card>

        <p className="footer-text">
          © 2026 Your Application. All rights reserved.
        </p>

      </Container>
    </div>
  );
};

export default ForgotPassword;
