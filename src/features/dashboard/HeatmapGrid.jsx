import React from 'react';

// Color scale: Blue (low) -> Green -> Yellow -> Red (high)
const getColor = (value) => {
    if (value === 0) return '#1e293b'; // Empty/Background
    // Simple linear interpolation could work, but let's do steps
    if (value < 50) return `rgb(0, 0, ${150 + value * 2})`; // Blueish
    if (value < 100) return `rgb(0, ${150 + (value - 50) * 2}, 255)`; // Cyan-ish
    if (value < 150) return `rgb(0, 255, ${255 - (value - 100) * 5})`; // Green to Yellow
    if (value < 200) return `rgb(255, 255, 0)`; // Yellow
    return `rgb(255, ${255 - (value - 200) * 5}, 0)`; // Red
};

export function HeatmapGrid({ data, onClick }) {
    return (
        <div
            className="grid gap-[1px] bg-slate-800 p-1 rounded border border-slate-700 aspect-square w-full max-w-[500px] mx-auto"
            style={{ gridTemplateColumns: 'repeat(32, 1fr)' }}
        >
            {data.map((row, y) =>
                row.map((val, x) => (
                    <div
                        key={`${x}-${y}`}
                        className="w-full h-full aspect-square"
                        style={{ backgroundColor: getColor(val) }}
                        title={`Pressure: ${val.toFixed(0)} at [${x},${y}]`}
                        onClick={() => onClick && onClick(x, y, val)}
                    />
                ))
            )}
        </div>
    );
}
