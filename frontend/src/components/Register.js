import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState('');
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const checkPasswordStrength = (password) => {
    if (password.length === 0) return '';
    if (password.length < 6) return 'weak';
    if (password.length < 8) return 'medium';
    return 'strong';
  };

  const handlePasswordChange = (e) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
    setPasswordStrength(checkPasswordStrength(newPassword));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters long');
      return;
    }

    setIsLoading(true);
    try {
      await register(name, email, password);
      toast.success('Registration successful! Welcome to our library!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  const getPasswordStrengthColor = () => {
    switch (passwordStrength) {
      case 'weak': return '#dc3545';
      case 'medium': return '#ffc107';
      case 'strong': return '#28a745';
      default: return '#6c757d';
    }
  };

  const getPasswordStrengthText = () => {
    switch (passwordStrength) {
      case 'weak': return 'Weak';
      case 'medium': return 'Medium';
      case 'strong': return 'Strong';
      default: return '';
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center position-relative overflow-hidden"
         style={{
           background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 50%, #4facfe 100%)',
           backgroundSize: '400% 400%',
           animation: 'gradientShift 15s ease infinite'
         }}>

      {/* Animated Background Elements */}
      <div className="position-absolute top-0 start-0 w-100 h-100">
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
        </div>
      </div>

      <div className="container-fluid px-4">
        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-8 col-sm-10">
            <div className="card border-0 shadow-2xl rounded-4 overflow-hidden"
                 style={{
                   background: 'rgba(255, 255, 255, 0.95)',
                   backdropFilter: 'blur(20px)',
                   border: '1px solid rgba(255, 255, 255, 0.2)',
                   boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15)'
                 }}>

              {/* Header */}
              <div className="card-header border-0 bg-transparent p-4 text-center">
                <div className="mb-3">
                  <div className="logo-circle mx-auto mb-3" style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #f093fb, #f5576c)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '2rem',
                    fontWeight: 'bold',
                    boxShadow: '0 10px 30px rgba(240, 147, 251, 0.3)'
                  }}>
                    ✨
                  </div>
                </div>
                <h2 className="mb-2 fw-bold" style={{
                  background: 'linear-gradient(45deg, #f093fb, #f5576c)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}>
                  Join Our Library
                </h2>
                <p className="text-muted mb-0">Create your account and start your reading journey</p>
              </div>

              {/* Form */}
              <div className="card-body p-4">
                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label className="form-label fw-semibold text-dark mb-2">
                      <i className="fas fa-user me-2 text-danger"></i>Full Name
                    </label>
                    <div className="input-group">
                      <span className="input-group-text border-0 bg-light">
                        <i className="fas fa-id-card text-muted"></i>
                      </span>
                      <input
                        type="text"
                        className="form-control form-control-lg border-0 bg-light"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your full name"
                        required
                        style={{
                          borderRadius: '0 10px 10px 0',
                          fontSize: '1rem'
                        }}
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold text-dark mb-2">
                      <i className="fas fa-envelope me-2 text-primary"></i>Email Address
                    </label>
                    <div className="input-group">
                      <span className="input-group-text border-0 bg-light">
                        <i className="fas fa-at text-muted"></i>
                      </span>
                      <input
                        type="email"
                        className="form-control form-control-lg border-0 bg-light"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        required
                        style={{
                          borderRadius: '0 10px 10px 0',
                          fontSize: '1rem'
                        }}
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold text-dark mb-2">
                      <i className="fas fa-lock me-2 text-warning"></i>Password
                    </label>
                    <div className="input-group">
                      <span className="input-group-text border-0 bg-light">
                        <i className="fas fa-key text-muted"></i>
                      </span>
                      <input
                        type="password"
                        className="form-control form-control-lg border-0 bg-light"
                        value={password}
                        onChange={handlePasswordChange}
                        placeholder="Create a strong password"
                        required
                        style={{
                          borderRadius: '0 10px 10px 0',
                          fontSize: '1rem'
                        }}
                      />
                    </div>
                    {password && (
                      <div className="mt-2">
                        <small className="text-muted">Password strength: </small>
                        <span style={{ color: getPasswordStrengthColor() }}>
                          {getPasswordStrengthText()}
                        </span>
                        <div className="progress mt-1" style={{ height: '4px' }}>
                          <div
                            className="progress-bar"
                            style={{
                              width: passwordStrength === 'weak' ? '33%' :
                                     passwordStrength === 'medium' ? '66%' : '100%',
                              backgroundColor: getPasswordStrengthColor()
                            }}
                          ></div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold text-dark mb-2">
                      <i className="fas fa-shield-alt me-2 text-success"></i>Confirm Password
                    </label>
                    <div className="input-group">
                      <span className="input-group-text border-0 bg-light">
                        <i className="fas fa-check-circle text-muted"></i>
                      </span>
                      <input
                        type="password"
                        className="form-control form-control-lg border-0 bg-light"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Confirm your password"
                        required
                        style={{
                          borderRadius: '0 10px 10px 0',
                          fontSize: '1rem'
                        }}
                      />
                    </div>
                    {confirmPassword && password !== confirmPassword && (
                      <small className="text-danger mt-1 d-block">
                        <i className="fas fa-exclamation-triangle me-1"></i>
                        Passwords do not match
                      </small>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="btn btn-danger w-100 btn-lg rounded-pill mb-3 position-relative overflow-hidden"
                    disabled={isLoading || password !== confirmPassword}
                    style={{
                      background: 'linear-gradient(135deg, #f093fb, #f5576c)',
                      border: 'none',
                      fontSize: '1.1rem',
                      fontWeight: '600',
                      padding: '12px 0',
                      transition: 'all 0.3s ease',
                      boxShadow: '0 8px 25px rgba(240, 147, 251, 0.3)'
                    }}
                  >
                    {isLoading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Creating Account...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-user-plus me-2"></i>
                        Create Account
                      </>
                    )}
                  </button>
                </form>

                {/* Benefits */}
                <div className="text-center mb-4">
                  <small className="text-muted d-block mb-3">By joining, you'll get access to:</small>
                  <div className="row g-2">
                    <div className="col-4">
                      <div className="p-2 rounded-3" style={{ background: 'rgba(240, 147, 251, 0.1)' }}>
                        <i className="fas fa-book text-danger mb-1"></i>
                        <br />
                        <small className="text-muted">1000+ Books</small>
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="p-2 rounded-3" style={{ background: 'rgba(102, 126, 234, 0.1)' }}>
                        <i className="fas fa-clock text-primary mb-1"></i>
                        <br />
                        <small className="text-muted">24/7 Access</small>
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="p-2 rounded-3" style={{ background: 'rgba(40, 167, 69, 0.1)' }}>
                        <i className="fas fa-mobile-alt text-success mb-1"></i>
                        <br />
                        <small className="text-muted">Mobile App</small>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Login Link */}
                <div className="text-center">
                  <p className="mb-0 text-muted">
                    Already have an account?
                    <Link
                      to="/login"
                      className="text-decoration-none fw-semibold ms-2"
                      style={{
                        color: '#f093fb',
                        transition: 'color 0.3s ease'
                      }}
                    >
                      Sign In
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .floating-shapes {
          position: absolute;
          width: 100%;
          height: 100%;
          overflow: hidden;
        }

        .shape {
          position: absolute;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          animation: float 20s infinite linear;
        }

        .shape-1 {
          width: 80px;
          height: 80px;
          top: 10%;
          left: 10%;
          animation-delay: 0s;
        }

        .shape-2 {
          width: 60px;
          height: 60px;
          top: 60%;
          right: 10%;
          animation-delay: 5s;
        }

        .shape-3 {
          width: 100px;
          height: 100px;
          bottom: 20%;
          left: 20%;
          animation-delay: 10s;
        }

        .shape-4 {
          width: 40px;
          height: 40px;
          top: 30%;
          right: 30%;
          animation-delay: 15s;
        }

        @keyframes float {
          0% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-30px) rotate(120deg); }
          66% { transform: translateY(20px) rotate(240deg); }
          100% { transform: translateY(0px) rotate(360deg); }
        }

        .shadow-2xl {
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.25);
        }

        .btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 30px rgba(240, 147, 251, 0.4) !important;
        }

        .input-group-text {
          border-radius: '10px 0 0 10px';
        }
      `}</style>
    </div>
  );
};

export default Register;
