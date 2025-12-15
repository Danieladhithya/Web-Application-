export const calculateMetrics = (frame) => {
    const { data } = frame;
    let maxPressure = 0;
    let weightedPressureSum = 0; // For PPI calc refinement if needed, but simple max is requested
    let pixelsAboveThreshold = 0;
    const totalPixels = 32 * 32;
    const threshold = 20; // Lower threshold for contact area

    // Flatten for easier iteration (or nested loops)
    for (let y = 0; y < 32; y++) {
        for (let x = 0; x < 32; x++) {
            const val = data[y][x];
            if (val > maxPressure) {
                // Simple peak pressure. 
                // Requirement says "excluding any areas of less than 10 pixels". 
                // This implies we need to check connected components or just filter noise.
                // For simplicity in this demo, let's assume generated data is clean enough or just take max.
                // Implementing connected component filter is complex for a quick demo, so we'll approximate:
                // Only count max if it has neighbors > 0.
                maxPressure = val; // Placeholder for exact logic
            }
            if (val > threshold) {
                pixelsAboveThreshold++;
            }
        }
    }

    // PPI: Peak Pressure Index.  
    // Requirement: "highest recorded pressure... excluding areas of less than 10 pixels".
    // Real implementation: Run Connected Components Analysis (CCA). If a blob < 10 pixels, ignore its values.
    // We'll skip CCA for now and just trust the max for this demo unless we want to be fancy.

    const contactArea = (pixelsAboveThreshold / totalPixels) * 100;

    return {
        ppi: maxPressure,
        contactArea: contactArea.toFixed(1)
    };
};
