import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Calendar } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await login(email, password);
      if (data.role === 'ADMIN') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError('Invalid credentials. Please try again.');
    }
  };

  return (
    <div className="auth-layout">
      <div className="auth-box card">
        <div style={{textAlign: 'center', marginBottom: '2rem'}}>
            <Calendar size={48} color="var(--primary-color)" style={{margin: '0 auto'}}/>
            <h2 className="page-title" style={{marginTop: '1rem'}}>Welcome Back</h2>
            <p style={{color: 'var(--text-secondary)'}}>Login to book your appointment</p>
        </div>
        {error && <div className="badge badge-danger" style={{width: '100%', marginBottom: '1rem', padding: '0.75rem'}}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="form-input" required />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="form-input" required />
          </div>
          <button type="submit" className="btn btn-primary" style={{width: '100%', marginTop: '1rem'}}>Login</button>
        </form>
        <div style={{marginTop: '1.5rem', textAlign: 'center'}}>
          Don't have an account? <Link to="/register" style={{color: 'var(--primary-color)', fontWeight: '600'}}>Register here</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
