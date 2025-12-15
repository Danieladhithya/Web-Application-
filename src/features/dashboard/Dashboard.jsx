import React, { useState, useEffect, useMemo } from 'react';
import { HeatmapGrid } from './HeatmapGrid';
import { generateSessionData } from '../../mock/generateData';
import { calculateMetrics } from '../../utils/metrics';
import { Clock, Activity, Maximize, MessageSquare } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import './Dashboard.css';

export function Dashboard() {
    const [frames, setFrames] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        // efficient data loading
        const data = generateSessionData();
        setFrames(data);
        setCurrentIndex(data.length - 1); // Start at latest
    }, []);

    const currentFrame = frames[currentIndex];

    const metrics = useMemo(() => {
        if (!currentFrame) return { ppi: 0, contactArea: 0 };
        return calculateMetrics(currentFrame);
    }, [currentFrame]);

    // Transform frames for chart
    const chartData = useMemo(() => {
        return frames.map((f, i) => {
            const m = calculateMetrics(f);
            return {
                time: new Date(f.timestamp).getHours() + ':00',
                ppi: m.ppi,
                contactArea: parseFloat(m.contactArea)
            };
        });
    }, [frames]);

    if (!currentFrame) return <div style={{ color: 'white' }}>Loading data...</div>;

    return (
        <div className="dashboard-grid">
            {/* Left Column: Heatmap & Charts */}
            <div className="dashboard-left">
                {/* Heatmap Card */}
                <div className="dashboard-card">
                    <div className="card-header">
                        <h3 className="card-title">
                            <Activity style={{ color: '#0ea5e9' }} />
                            Live Pressure Map
                        </h3>
                        <span className="card-subtitle">
                            {new Date(currentFrame.timestamp).toLocaleString()}
                        </span>
                    </div>

                    <div className="heatmap-container">
                        <HeatmapGrid data={currentFrame.data} />
                    </div>

                    <div className="timeline-control">
                        <label className="timeline-label">Timeline Scrubber</label>
                        <input
                            type="range"
                            min="0"
                            max={frames.length - 1}
                            value={currentIndex}
                            onChange={(e) => setCurrentIndex(parseInt(e.target.value))}
                            className="timeline-slider"
                        />
                        <div className="timeline-labels">
                            <span>24h ago</span>
                            <span>Now</span>
                        </div>
                    </div>
                </div>

                {/* Chart Card */}
                <div className="dashboard-card">
                    <h3 className="card-title">
                        <Activity style={{ color: '#0ea5e9' }} />
                        Pressure History
                    </h3>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={chartData}>
                                <XAxis dataKey="time" stroke="#64748b" fontSize={12} />
                                <YAxis stroke="#64748b" fontSize={12} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                                    itemStyle={{ color: '#f8fafc' }}
                                />
                                <Line type="monotone" dataKey="ppi" stroke="#0ea5e9" strokeWidth={3} dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Right Column: Metrics & Comments */}
            <div className="dashboard-right">
                {/* Key Metrics */}
                <div className="metrics-grid">
                    <div className="metric-card">
                        <div className="metric-header">
                            <Maximize size={18} />
                            <span className="metric-label">Peak Pressure</span>
                        </div>
                        <div className="metric-value">
                            {metrics.ppi}
                            <span className="metric-unit">mmHg</span>
                        </div>
                    </div>

                    <div className="metric-card">
                        <div className="metric-header">
                            <Activity size={18} />
                            <span className="metric-label">Contact Area</span>
                        </div>
                        <div className="metric-value">
                            {metrics.contactArea}
                            <span className="metric-unit">%</span>
                        </div>
                    </div>
                </div>

                {/* Comments Section */}
                <div className="dashboard-card comments-section">
                    <h3 className="card-title">
                        <MessageSquare style={{ color: '#10b981' }} />
                        Clinician Notes
                    </h3>

                    <div className="comments-list">
                        <div className="comment-item">
                            <div className="comment-header">
                                <span className="comment-author">Dr. Sarah Smith</span>
                                <span className="comment-time">2 hours ago</span>
                            </div>
                            <p className="comment-text">Noted increased pressure on the left sacral region. Recommended repositioning every 2 hours.</p>
                        </div>
                    </div>

                    <input
                        type="text"
                        placeholder="Add a note..."
                        className="comment-input"
                    />
                </div>
            </div>
        </div>
    );
}
