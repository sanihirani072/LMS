import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const ManageBorrowed = () => {
  const [borrowedBooks, setBorrowedBooks] = useState([]);
  const [users, setUsers] = useState([]);
  const [books, setBooks] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ userId: '', bookId: '' });
  const [editing, setEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchBorrowedBooks();
    fetchUsers();
    fetchBooks();
  }, []);

  const fetchBorrowedBooks = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/borrowed', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBorrowedBooks(response.data);
    } catch (error) {
      toast.error('Failed to fetch borrowed books');
    }
  };

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/users', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(response.data);
    } catch (error) {
      toast.error('Failed to fetch users');
    }
  };

  const fetchBooks = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/books', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBooks(response.data);
    } catch (error) {
      toast.error('Failed to fetch books');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      if (editing) {
        await axios.put(`http://localhost:5000/api/borrowed/${currentId}/return`, {}, {
          headers: { Authorization: `Bearer ${token}` },
        });
        toast.success('Book returned successfully');
      } else {
        await axios.post('http://localhost:5000/api/borrowed', formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
        toast.success('Book assigned successfully');
      }
      fetchBorrowedBooks();
      setShowModal(false);
      setFormData({ userId: '', bookId: '' });
      setEditing(false);
      setCurrentId(null);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleReturn = (id) => {
    setEditing(true);
    setCurrentId(id);
    setShowModal(true);
  };

  const availableBooks = books.filter(book => book.available);

  // Filter borrowed books based on search term
  const filteredBorrowedBooks = borrowedBooks.filter(borrowed =>
    borrowed.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    borrowed.book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    borrowed.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Manage Borrowed Books</h2>
        <button className="btn btn-success" onClick={() => setShowModal(true)}>Assign Book</button>
      </div>

      {/* Search Bar */}
      <div className="mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Search by user name, book title, or status..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>User</th>
            <th>Book</th>
            <th>Issue Date</th>
            <th>Return Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredBorrowedBooks.map((borrowed) => (
            <tr key={borrowed._id}>
              <td>{borrowed.user.name}</td>
              <td>{borrowed.book.title}</td>
              <td>{new Date(borrowed.issueDate).toLocaleDateString()}</td>
              <td>{borrowed.returnDate ? new Date(borrowed.returnDate).toLocaleDateString() : '-'}</td>
              <td>{borrowed.status}</td>
              <td>
                {borrowed.status === 'issued' && (
                  <button className="btn btn-warning btn-sm" onClick={() => handleReturn(borrowed._id)}>Return</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <div className="modal show d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{editing ? 'Return Book' : 'Assign Book'}</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  {!editing && (
                    <>
                      <div className="mb-3">
                        <label className="form-label">User</label>
                        <select
                          className="form-select"
                          value={formData.userId}
                          onChange={(e) => setFormData({ ...formData, userId: e.target.value })}
                          required
                        >
                          <option value="">Select User</option>
                          {users.map((user) => (
                            <option key={user._id} value={user._id}>{user.name}</option>
                          ))}
                        </select>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Book</label>
                        <select
                          className="form-select"
                          value={formData.bookId}
                          onChange={(e) => setFormData({ ...formData, bookId: e.target.value })}
                          required
                        >
                          <option value="">Select Book</option>
                          {availableBooks.map((book) => (
                            <option key={book._id} value={book._id}>{book.title}</option>
                          ))}
                        </select>
                      </div>
                    </>
                  )}
                  {editing && <p>Confirm return of the book?</p>}
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">{editing ? 'Return' : 'Assign'}</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageBorrowed;
