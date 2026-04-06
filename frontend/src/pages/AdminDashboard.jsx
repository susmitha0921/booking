import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/axiosConfig';

const AdminDashboard = () => {
    const [appointments, setAppointments] = useState([]);
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            const res = await api.get('/admin/appointments');
            setAppointments(res.data);
        } catch (error) {
            console.error(error);
        }
    };

    const createSlot = async (e) => {
        e.preventDefault();
        try {
            await api.post('/admin/slots', { date, time, availability: 'AVAILABLE' });
            setMessage('Slot created successfully!');
            setDate(''); setTime('');
        } catch (error) {
            setMessage('Error creating slot');
        }
    }

    return (
        <div>
            <Navbar />
            <div className="container" style={{paddingTop: '2rem'}}>
                <h2 className="page-title">Admin Dashboard</h2>
                {message && <div className="badge badge-success" style={{marginBottom: '1rem', fontSize: '1rem'}}>{message}</div>}
                
                <div className="card" style={{marginBottom: '2rem'}}>
                    <h3>Create New Availability Slot</h3>
                    <form onSubmit={createSlot} style={{display: 'flex', gap: '1rem', marginTop: '1rem', alignItems: 'flex-end'}}>
                        <div className="form-group" style={{margin: 0}}>
                            <label className="form-label">Date</label>
                            <input type="date" className="form-input" value={date} onChange={e => setDate(e.target.value)} required />
                        </div>
                        <div className="form-group" style={{margin: 0}}>
                            <label className="form-label">Time</label>
                            <input type="time" className="form-input" value={time} onChange={e => setTime(e.target.value)} required />
                        </div>
                        <button type="submit" className="btn btn-secondary">Add Slot</button>
                    </form>
                </div>

                <h3>All Bookings Overview</h3>
                <div style={{overflowX: 'auto', marginTop: '1rem'}}>
                    <table style={{width: '100%', borderCollapse: 'collapse', backgroundColor: 'var(--surface-color)'}}>
                        <thead>
                            <tr style={{borderBottom: '2px solid var(--border-color)', textAlign: 'left'}}>
                                <th style={{padding: '1rem'}}>ID</th>
                                <th style={{padding: '1rem'}}>User Email</th>
                                <th style={{padding: '1rem'}}>Date</th>
                                <th style={{padding: '1rem'}}>Time</th>
                                <th style={{padding: '1rem'}}>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {appointments.map(app => (
                                <tr key={app.id} style={{borderBottom: '1px solid var(--border-color)'}}>
                                    <td style={{padding: '1rem'}}>{app.id}</td>
                                    <td style={{padding: '1rem'}}>{app.user?.email}</td>
                                    <td style={{padding: '1rem'}}>{app.date}</td>
                                    <td style={{padding: '1rem'}}>{app.time}</td>
                                    <td style={{padding: '1rem'}}>
                                        <span className={`badge ${app.status === 'BOOKED' ? 'badge-info' : 'badge-danger'}`}>
                                            {app.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
