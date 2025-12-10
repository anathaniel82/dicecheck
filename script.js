// Initialize counts for each button
const counts = {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
    6: 0
};

// Expected probability (1/6)
const EXPECTED_PROB = 1 / 6;

// Function to handle button press
function handleButtonPress(number) {
    counts[number]++;
    updateDisplay();
}

// Function to update all displays
function updateDisplay() {
    const total = Object.values(counts).reduce((sum, count) => sum + count, 0);
    
    // Update total count
    document.getElementById('total-count').textContent = total;
    
    // Update bar chart
    updateBarChart(total);
    
    // Update statistics
    updateStatistics(total);
}

// Function to update bar chart
function updateBarChart(total) {
    const maxCount = Math.max(...Object.values(counts), 1);
    const barChart = document.getElementById('bar-chart');
    const chartHeight = barChart.offsetHeight || 200; // Get actual height or default to 200px
    
    for (let i = 1; i <= 6; i++) {
        const count = counts[i];
        const bar = document.getElementById(`bar-${i}`);
        const value = document.getElementById(`value-${i}`);
        
        // Calculate height in pixels based on max count
        let heightPx = 0;
        if (total > 0 && maxCount > 0) {
            heightPx = (count / maxCount) * chartHeight;
        }
        
        // Set minimum height for visibility when count > 0
        if (count > 0 && heightPx < 10) {
            heightPx = 10;
        }
        
        // Update bar height
        bar.style.height = `${heightPx}px`;
        
        // Update value display
        value.textContent = count;
    }
}

// Function to update statistics grid
function updateStatistics(total) {
    for (let i = 1; i <= 6; i++) {
        const count = counts[i];
        const prob = total > 0 ? count / total : 0;
        const deviation = Math.abs(prob - EXPECTED_PROB);
        
        // Update probability display
        const probElement = document.getElementById(`prob-${i}`);
        probElement.textContent = prob.toFixed(4);
        
        // Update deviation display
        const devElement = document.getElementById(`dev-${i}`);
        devElement.textContent = `Deviation: ${deviation.toFixed(4)}`;
        
        // Highlight based on deviation
        const statItem = document.getElementById(`stat-${i}`);
        statItem.classList.remove('high-deviation', 'medium-deviation', 'low-deviation');
        
        if (deviation > 0.1) {
            statItem.classList.add('high-deviation');
        } else if (deviation > 0.05) {
            statItem.classList.add('medium-deviation');
        } else if (total > 0) {
            statItem.classList.add('low-deviation');
        }
    }
}

// Add click event listeners to buttons
for (let i = 1; i <= 6; i++) {
    const button = document.getElementById(`btn-${i}`);
    button.addEventListener('click', () => handleButtonPress(i));
}

// Add keyboard event listeners
document.addEventListener('keydown', (event) => {
    const key = event.key;
    if (key >= '1' && key <= '6') {
        const number = parseInt(key);
        handleButtonPress(number);
        
        // Visual feedback
        const button = document.getElementById(`btn-${number}`);
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = '';
        }, 100);
    }
});

// Function to reset all counts
function resetCounts() {
    for (let i = 1; i <= 6; i++) {
        counts[i] = 0;
    }
    updateDisplay();
}

// Function to save screenshot
async function saveResults() {
    const saveButton = document.getElementById('save-btn');
    const originalText = saveButton.textContent;
    
    try {
        // Disable button and show loading state
        saveButton.disabled = true;
        saveButton.textContent = 'Saving...';
        
        // Wait for html2canvas to be available
        if (typeof html2canvas === 'undefined') {
            throw new Error('html2canvas library not loaded');
        }
        
        // Capture the container
        const container = document.querySelector('.container');
        const canvas = await html2canvas(container, {
            backgroundColor: '#000000',
            scale: 2,
            logging: false
        });
        
        // Convert canvas to blob and download
        canvas.toBlob((blob) => {
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `dice-check-results-${Date.now()}.png`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
            
            // Restore button
            saveButton.disabled = false;
            saveButton.textContent = originalText;
        }, 'image/png');
    } catch (error) {
        console.error('Error saving screenshot:', error);
        alert('Error saving screenshot. Please try again.');
        saveButton.disabled = false;
        saveButton.textContent = originalText;
    }
}

// Add reset button event listener
document.getElementById('reset-btn').addEventListener('click', resetCounts);

// Add save button event listener
document.getElementById('save-btn').addEventListener('click', saveResults);

// Initialize display
updateDisplay();

