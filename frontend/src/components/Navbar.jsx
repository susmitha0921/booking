import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Calendar, LogOut } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    }

    return (
        <nav className="navbar">
            <div className="container" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <Link to={user?.role === 'ADMIN' ? '/admin' : '/dashboard'} className="navbar-brand">
                    <Calendar /> AppointmentHub
                </Link>
                <div style={{display: 'flex', gap: '1.5rem', alignItems: 'center'}}>
                    {user?.role === 'USER' && <Link to="/my-appointments" style={{fontWeight: '500'}}>My Appointments</Link>}
                    <span style={{color: 'var(--text-secondary)'}}>Hi, {user?.name || user?.email}</span>
                    <button onClick={handleLogout} className="btn btn-outline" style={{padding: '0.5rem 1rem'}}><LogOut size={16}/> Logout</button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
