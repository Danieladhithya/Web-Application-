import { Settings as SettingsIcon, Users, Shield, Database } from 'lucide-react';
import './Settings.css';

export function SettingsPage() {
    return (
        <div className="settings-page">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Settings</h1>
                    <p className="page-subtitle">Manage system configuration</p>
                </div>
            </div>

            <div className="settings-grid">
                <div className="settings-card">
                    <div className="settings-icon">
                        <Users size={28} />
                    </div>
                    <h3>User Management</h3>
                    <p>Create and manage user accounts for patients, clinicians, and administrators.</p>
                    <button className="settings-button">Manage Users</button>
                </div>

                <div className="settings-card">
                    <div className="settings-icon">
                        <Shield size={28} />
                    </div>
                    <h3>Security</h3>
                    <p>Configure authentication, permissions, and security policies.</p>
                    <button className="settings-button">Security Settings</button>
                </div>

                <div className="settings-card">
                    <div className="settings-icon">
                        <Database size={28} />
                    </div>
                    <h3>Data Management</h3>
                    <p>Manage data retention, backups, and export configurations.</p>
                    <button className="settings-button">Data Settings</button>
                </div>

                <div className="settings-card">
                    <div className="settings-icon">
                        <SettingsIcon size={28} />
                    </div>
                    <h3>System Configuration</h3>
                    <p>Configure system-wide settings and preferences.</p>
                    <button className="settings-button">System Settings</button>
                </div>
            </div>
        </div>
    );
}
