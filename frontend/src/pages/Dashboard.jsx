import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/axiosConfig';

const Dashboard = () => {
    const [slots, setSlots] = useState([]);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchSlots();
    }, []);

    const fetchSlots = async () => {
        try {
            const res = await api.get('/appointments/slots');
            setSlots(res.data);
        } catch (error) {
            console.error("Error fetching slots", error);
        }
    };

    const bookSlot = async (slotId) => {
        try {
            const res = await api.post(`/appointments/book/${slotId}`);
            setMessage(res.data.message);
            fetchSlots(); // Refresh list
        } catch (error) {
            setMessage(error.response?.data?.message || 'Error booking slot');
        }
    };

    return (
        <div>
            <Navbar />
            <div className="container" style={{paddingTop: '2rem'}}>
                <h2 className="page-title">Available Slots</h2>
                {message && <div className="badge badge-info" style={{marginBottom: '1rem', fontSize: '1rem'}}>{message}</div>}
                
                <div className="grid-container">
                    {slots.length === 0 ? <p>No slots available right now.</p> : null}
                    {slots.map(slot => (
                        <div key={slot.id} className="card" style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                <strong>Date:</strong> <span>{slot.date}</span>
                            </div>
                            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                <strong>Time:</strong> <span className="badge badge-success">{slot.time}</span>
                            </div>
                            <button onClick={() => bookSlot(slot.id)} className="btn btn-primary" style={{marginTop: 'auto'}}>Book Appointment</button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
