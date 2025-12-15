import { Users, UserPlus, Search } from 'lucide-react';
import './Patients.css';

export function PatientsPage() {
    const patients = [
        { id: 1, name: 'John Doe', status: 'Active', lastSession: '2 hours ago', riskLevel: 'Low' },
        { id: 2, name: 'Jane Smith', status: 'Active', lastSession: '5 hours ago', riskLevel: 'Medium' },
        { id: 3, name: 'Robert Johnson', status: 'Inactive', lastSession: '2 days ago', riskLevel: 'High' },
        { id: 4, name: 'Emily Davis', status: 'Active', lastSession: '1 hour ago', riskLevel: 'Low' },
    ];

    return (
        <div className="patients-page">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Patients</h1>
                    <p className="page-subtitle">Manage and monitor all patients</p>
                </div>
                <button className="btn-primary">
                    <UserPlus size={20} />
                    <span>Add Patient</span>
                </button>
            </div>

            <div className="search-bar">
                <Search size={20} />
                <input type="text" placeholder="Search patients..." />
            </div>

            <div className="patients-grid">
                {patients.map((patient) => (
                    <div key={patient.id} className="patient-card">
                        <div className="patient-header">
                            <div className="patient-avatar">
                                <Users size={24} />
                            </div>
                            <div className="patient-info">
                                <h3>{patient.name}</h3>
                                <span className={`status-badge ${patient.status.toLowerCase()}`}>
                                    {patient.status}
                                </span>
                            </div>
                        </div>
                        <div className="patient-details">
                            <div className="detail-row">
                                <span className="detail-label">Last Session:</span>
                                <span className="detail-value">{patient.lastSession}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">Risk Level:</span>
                                <span className={`risk-badge ${patient.riskLevel.toLowerCase()}`}>
                                    {patient.riskLevel}
                                </span>
                            </div>
                        </div>
                        <button className="view-button">View Dashboard</button>
                    </div>
                ))}
            </div>
        </div>
    );
}
