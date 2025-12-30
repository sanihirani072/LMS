import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import ManageUsers from './admin/ManageUsers';
import ManageBooks from './admin/ManageBooks';
import ManageCategories from './admin/ManageCategories';
import ManageBorrowed from './admin/ManageBorrowed';

const AdminDashboard = () => {
  const { logout, user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('users');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'users':
        return <ManageUsers />;
      case 'books':
        return <ManageBooks />;
      case 'categories':
        return <ManageCategories />;
      case 'borrowed':
        return <ManageBorrowed />;
      default:
        return <ManageUsers />;
    }
  };

  const tabs = [
    { id: 'users', label: '👥 Manage Users', description: 'User management & roles' },
    { id: 'books', label: '📚 Manage Books', description: 'Book inventory & details' },
    { id: 'categories', label: '🏷️ Manage Categories', description: 'Book categories & organization' },
    { id: 'borrowed', label: '📖 Manage Borrowed', description: 'Borrowing records & returns' }
  ];

  return (
    <div className="min-vh-100" style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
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
                  background: 'linear-gradient(45deg, #667eea, #764ba2)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontWeight: '700'
                }}>
                  🚀 Admin Dashboard
                </h1>
                <p className="text-muted mb-0">Welcome back, {user?.name}! Manage your library system efficiently.</p>
              </div>
              <div className="d-flex align-items-center gap-3">
                <div className="text-end">
                  <div className="badge bg-success px-3 py-2 rounded-pill">
                    <i className="fas fa-crown me-1"></i>Administrator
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

        {/* Navigation Cards */}
        <div className="row mb-4">
          {tabs.map((tab) => (
            <div key={tab.id} className="col-lg-3 col-md-6 mb-3">
              <div
                className={`card h-100 border-0 shadow-sm cursor-pointer transition-all ${
                  activeTab === tab.id ? 'shadow-lg' : ''
                }`}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  transform: activeTab === tab.id ? 'translateY(-5px)' : 'translateY(0)',
                  background: activeTab === tab.id
                    ? 'linear-gradient(135deg, #667eea, #764ba2)'
                    : 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(10px)',
                  border: activeTab === tab.id ? '2px solid rgba(102, 126, 234, 0.3)' : '1px solid rgba(255, 255, 255, 0.2)'
                }}
              >
                <div className="card-body text-center p-4">
                  <h5 className={`card-title mb-2 ${activeTab === tab.id ? 'text-white' : 'text-dark'}`}>
                    {tab.label}
                  </h5>
                  <p className={`card-text small mb-0 ${activeTab === tab.id ? 'text-white-50' : 'text-muted'}`}>
                    {tab.description}
                  </p>
                  {activeTab === tab.id && (
                    <div className="mt-3">
                      <div className="badge bg-white text-primary px-3 py-1 rounded-pill">
                        <i className="fas fa-check me-1"></i>Active
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Content Area */}
        <div className="row">
          <div className="col-12">
            <div className="card border-0 shadow-lg rounded-4"
                 style={{
                   background: 'rgba(255, 255, 255, 0.95)',
                   backdropFilter: 'blur(10px)',
                   border: '1px solid rgba(255, 255, 255, 0.2)'
                 }}>
              <div className="card-body p-4">
                {renderTabContent()}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .cursor-pointer {
          cursor: pointer;
        }
        .transition-all {
          transition: all 0.3s ease;
        }
        .min-vh-100 {
          min-height: 100vh;
        }
      `}</style>
    </div>
  );
};

export default AdminDashboard;
