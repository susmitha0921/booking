import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/axiosConfig';

const MyAppointments = () => {
    const [appointments, setAppointments] = useState([]);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            const res = await api.get('/appointments/my-appointments');
            setAppointments(res.data);
        } catch (error) {
            console.error("Error fetching appointments", error);
        }
    };

    const cancelAppointment = async (id) => {
        try {
            const res = await api.post(`/appointments/cancel/${id}`);
            setMessage(res.data.message);
            fetchAppointments();
        } catch (error) {
            setMessage(error.response?.data?.message || 'Error canceling appointment');
        }
    };

    return (
        <div>
            <Navbar />
            <div className="container" style={{paddingTop: '2rem'}}>
                <h2 className="page-title">My Appointments</h2>
                {message && <div className="badge badge-info" style={{marginBottom: '1rem', fontSize: '1rem'}}>{message}</div>}
                
                <div className="grid-container">
                    {appointments.length === 0 ? <p>You have no appointments.</p> : null}
                    {appointments.map(app => (
                        <div key={app.id} className="card" style={{display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
                            <div><strong>Date:</strong> {app.date}</div>
                            <div><strong>Time:</strong> {app.time}</div>
                            <div>
                                <strong>Status:</strong> 
                                <span className={`badge ${app.status === 'BOOKED' ? 'badge-info' : 'badge-danger'}`} style={{marginLeft: '0.5rem'}}>
                                    {app.status}
                                </span>
                            </div>
                            {app.status === 'BOOKED' && (
                                <button onClick={() => cancelAppointment(app.id)} className="btn btn-danger" style={{marginTop: '1rem'}}>Cancel</button>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MyAppointments;
