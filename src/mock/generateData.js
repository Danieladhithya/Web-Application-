export const generateFrame = (timestamp) => {
    // Generate a 32x32 matrix with some "hotspots" to simulate pressure points
    const matrix = Array(32).fill(0).map(() => Array(32).fill(0));

    // Create 2-3 pressure points
    const numPoints = 2 + Math.floor(Math.random() * 2);

    for (let i = 0; i < numPoints; i++) {
        const cx = 8 + Math.floor(Math.random() * 16);
        const cy = 8 + Math.floor(Math.random() * 16);
        const intensity = 150 + Math.floor(Math.random() * 105); // 150-255 peak
        const radius = 3 + Math.floor(Math.random() * 4);

        // Apply gaussian-ish distribution
        for (let y = 0; y < 32; y++) {
            for (let x = 0; x < 32; x++) {
                const dist = Math.sqrt(Math.pow(x - cx, 2) + Math.pow(y - cy, 2));
                if (dist < radius * 2) {
                    const val = Math.max(0, intensity * (1 - dist / (radius * 2)));
                    matrix[y][x] = Math.min(255, Math.floor(matrix[y][x] + val));
                }
            }
        }
    }

    // Add some noise
    for (let y = 0; y < 32; y++) {
        for (let x = 0; x < 32; x++) {
            if (matrix[y][x] > 0) {
                matrix[y][x] = Math.max(0, Math.min(255, matrix[y][x] + (Math.random() * 10 - 5)));
            }
        }
    }

    return {
        timestamp,
        data: matrix,
        comments: []
    };
};

export const generateSessionData = () => {
    const frames = [];
    const now = new Date();
    // Generate 24 hours of data, 1 frame per hour for simplicity in this demo (or 1 per minute?)
    // Let's do 1 frame per hour to keep it light, or maybe every few hours.
    // Actually, let's do 24 frames (1 per hour)
    for (let i = 0; i < 24; i++) {
        const time = new Date(now.getTime() - (23 - i) * 60 * 60 * 1000);
        frames.push(generateFrame(time.toISOString()));
    }
    return frames;
}
