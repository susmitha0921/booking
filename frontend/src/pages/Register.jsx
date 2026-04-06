import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { UserPlus } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(formData.name, formData.email, formData.password, 'USER');
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="auth-layout">
      <div className="auth-box card">
        <div style={{textAlign: 'center', marginBottom: '2rem'}}>
            <UserPlus size={48} color="var(--secondary-color)" style={{margin: '0 auto'}}/>
            <h2 className="page-title" style={{marginTop: '1rem'}}>Create Account</h2>
            <p style={{color: 'var(--text-secondary)'}}>Join us to book your appointments</p>
        </div>
        {error && <div className="badge badge-danger" style={{width: '100%', marginBottom: '1rem', padding: '0.75rem'}}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Name</label>
            <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="form-input" required />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="form-input" required />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input type="password" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} className="form-input" required minLength="6" />
          </div>
          <button type="submit" className="btn btn-secondary" style={{width: '100%', marginTop: '1rem'}}>Register</button>
        </form>
        <div style={{marginTop: '1.5rem', textAlign: 'center'}}>
          Already have an account? <Link to="/login" style={{color: 'var(--secondary-color)', fontWeight: '600'}}>Login</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
