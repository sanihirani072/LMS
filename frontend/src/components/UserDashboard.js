import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';

const UserDashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [borrowedBooks, setBorrowedBooks] = useState([]);
  const [stats, setStats] = useState({
    totalBorrowed: 0,
    activeBorrowed: 0,
    returnedBooks: 0
  });

  useEffect(() => {
    fetchBorrowedBooks();
  }, []);

  const fetchBorrowedBooks = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/borrowed/my');
      setBorrowedBooks(res.data);
      calculateStats(res.data);
    } catch (error) {
      toast.error('Failed to fetch borrowed books');
    }
  };

  const calculateStats = (books) => {
    const totalBorrowed = books.length;
    const activeBorrowed = books.filter(book => book.status === 'issued').length;
    const returnedBooks = books.filter(book => book.status === 'returned').length;

    setStats({
      totalBorrowed,
      activeBorrowed,
      returnedBooks
    });
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'issued':
        return <span className="badge bg-warning text-dark px-3 py-2 rounded-pill">📖 Issued</span>;
      case 'returned':
        return <span className="badge bg-success px-3 py-2 rounded-pill">✅ Returned</span>;
      default:
        return <span className="badge bg-secondary px-3 py-2 rounded-pill">Unknown</span>;
    }
  };

  return (
    <div className="min-vh-100" style={{
      background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      padding: '20px 0'
    }}>
      <div className="container-fluid">
        {/* Header */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center p-4 rounded-4 shadow-lg"
                 style={{
                   background: 'rgba(255, 255, 255, 0.95)',
                   backdropFilter: 'blur(10px)',
                   border: '1px solid rgba(255, 255, 255, 0.2)'
                 }}>
              <div>
                <h1 className="mb-1" style={{
                  background: 'linear-gradient(45deg, #f093fb, #f5576c)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontWeight: '700'
                }}>
                  📚 My Library Dashboard
                </h1>
                <p className="text-muted mb-0">Welcome back, {user?.name}! Here's your reading journey.</p>
              </div>
              <div className="d-flex align-items-center gap-3">
                <div className="text-end">
                  <div className="badge bg-info px-3 py-2 rounded-pill">
                    <i className="fas fa-user me-1"></i>User
                  </div>
                </div>
                <button
                  className="btn btn-outline-danger rounded-pill px-4 py-2"
                  onClick={logout}
                  style={{ borderWidth: '2px' }}
                >
                  <i className="fas fa-sign-out-alt me-2"></i>Logout
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="row mb-4">
          <div className="col-lg-4 col-md-6 mb-3">
            <div className="card border-0 shadow-lg rounded-4 h-100"
                 style={{
                   background: 'linear-gradient(135deg, #667eea, #764ba2)',
                   color: 'white'
                 }}>
              <div className="card-body text-center p-4">
                <div className="mb-3">
                  <i className="fas fa-book-open fa-3x opacity-75"></i>
                </div>
                <h2 className="mb-1">{stats.totalBorrowed}</h2>
                <p className="mb-0 opacity-75">Total Books Borrowed</p>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 mb-3">
            <div className="card border-0 shadow-lg rounded-4 h-100"
                 style={{
                   background: 'linear-gradient(135deg, #f093fb, #f5576c)',
                   color: 'white'
                 }}>
              <div className="card-body text-center p-4">
                <div className="mb-3">
                  <i className="fas fa-clock fa-3x opacity-75"></i>
                </div>
                <h2 className="mb-1">{stats.activeBorrowed}</h2>
                <p className="mb-0 opacity-75">Currently Reading</p>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 mb-3">
            <div className="card border-0 shadow-lg rounded-4 h-100"
                 style={{
                   background: 'linear-gradient(135deg, #4facfe, #00f2fe)',
                   color: 'white'
                 }}>
              <div className="card-body text-center p-4">
                <div className="mb-3">
                  <i className="fas fa-check-circle fa-3x opacity-75"></i>
                </div>
                <h2 className="mb-1">{stats.returnedBooks}</h2>
                <p className="mb-0 opacity-75">Books Returned</p>
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          {/* Borrowed Books */}
          <div className="col-lg-8 mb-4">
            <div className="card border-0 shadow-lg rounded-4 h-100"
                 style={{
                   background: 'rgba(255, 255, 255, 0.95)',
                   backdropFilter: 'blur(10px)',
                   border: '1px solid rgba(255, 255, 255, 0.2)'
                 }}>
              <div className="card-header border-0 bg-transparent p-4">
                <h3 className="mb-0" style={{
                  background: 'linear-gradient(45deg, #f093fb, #f5576c)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontWeight: '600'
                }}>
                  📖 My Borrowed Books
                </h3>
              </div>
              <div className="card-body p-4">
                {borrowedBooks.length === 0 ? (
                  <div className="text-center py-5">
                    <i className="fas fa-book fa-4x text-muted mb-3"></i>
                    <h4 className="text-muted">No borrowed books yet</h4>
                    <p className="text-muted">Start your reading journey by borrowing your first book!</p>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-hover">
                      <thead style={{ background: 'linear-gradient(45deg, #f093fb, #f5576c)', color: 'white' }}>
                        <tr>
                          <th className="border-0 py-3 px-4 rounded-start">📚 Book Details</th>
                          <th className="border-0 py-3">📅 Issue Date</th>
                          <th className="border-0 py-3">🔄 Return Date</th>
                          <th className="border-0 py-3 rounded-end">📊 Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {borrowedBooks.map(bb => (
                          <tr key={bb._id} className="border-bottom border-light">
                            <td className="py-3 px-4">
                              <div>
                                <strong className="text-dark">{bb.book.title}</strong>
                                <br />
                                <small className="text-muted">by {bb.book.author}</small>
                              </div>
                            </td>
                            <td className="py-3">
                              <div className="d-flex align-items-center">
                                <i className="fas fa-calendar-alt me-2 text-primary"></i>
                                {new Date(bb.issueDate).toLocaleDateString()}
                              </div>
                            </td>
                            <td className="py-3">
                              {bb.returnDate ? (
                                <div className="d-flex align-items-center">
                                  <i className="fas fa-calendar-check me-2 text-success"></i>
                                  {new Date(bb.returnDate).toLocaleDateString()}
                                </div>
                              ) : (
                                <span className="text-muted">-</span>
                              )}
                            </td>
                            <td className="py-3">
                              {getStatusBadge(bb.status)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Profile Card */}
          <div className="col-lg-4 mb-4">
            <div className="card border-0 shadow-lg rounded-4 h-100"
                 style={{
                   background: 'rgba(255, 255, 255, 0.95)',
                   backdropFilter: 'blur(10px)',
                   border: '1px solid rgba(255, 255, 255, 0.2)'
                 }}>
              <div className="card-header border-0 bg-transparent p-4">
                <h3 className="mb-0" style={{
                  background: 'linear-gradient(45deg, #667eea, #764ba2)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontWeight: '600'
                }}>
                  👤 My Profile
                </h3>
              </div>
              <div className="card-body p-4">
                <div className="text-center mb-4">
                  <div className="avatar-circle mx-auto mb-3" style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    background: 'linear-gradient(45deg, #f093fb, #f5576c)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '2rem',
                    fontWeight: 'bold'
                  }}>
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                </div>

                <div className="profile-info">
                  <div className="mb-3">
                    <label className="form-label text-muted small mb-1">Full Name</label>
                    <div className="p-3 rounded-3" style={{ background: 'rgba(102, 126, 234, 0.1)' }}>
                      <i className="fas fa-user me-2 text-primary"></i>
                      <strong>{user?.name}</strong>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label text-muted small mb-1">Email Address</label>
                    <div className="p-3 rounded-3" style={{ background: 'rgba(240, 147, 251, 0.1)' }}>
                      <i className="fas fa-envelope me-2 text-danger"></i>
                      {user?.email}
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label text-muted small mb-1">Account Type</label>
                    <div className="p-3 rounded-3" style={{ background: 'rgba(79, 172, 254, 0.1)' }}>
                      <i className="fas fa-id-badge me-2 text-info"></i>
                      <span className="badge bg-info text-white px-2 py-1 rounded-pill">
                        {user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .min-vh-100 {
          min-height: 100vh;
        }
        .avatar-circle {
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
        }
        .table-hover tbody tr:hover {
          background-color: rgba(102, 126, 234, 0.05);
        }
      `}</style>
    </div>
  );
};

export default UserDashboard;
