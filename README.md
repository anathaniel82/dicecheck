# Dice Check

A web application designed to analyze dice throws and detect potential bias in dice rolls. This tool helps you track and statistically analyze the distribution of dice outcomes to determine if a die is fair or biased.

## Origin Story

The idea for the app came up when I was playing a game called Snakes and Ladders with my daughter. The dice that we were using rolled the number one five times in a row. This gave me the sense that perhaps there was something wrong with the dice and there was a bias in how the dice was rolling. And I wanted to find a way to analyze the throws of the dice and understand if there was actually a bias here.

## Description

Dice Check is an interactive web application that analyzes dice throws and provides real-time statistical analysis. Users can record dice roll outcomes by pressing buttons or using the on-screen buttons, and the app automatically calculates probabilities and deviations from the expected fair distribution (1/6 for each face).

## Features

### Core Functionality

- **Six Interactive Buttons**: Numbered 1 through 6, representing each face of a standard die
- **Real-time Counting**: Tracks the number of times each button is pressed
- **Total Throw Counter**: Displays the cumulative total of all recorded throws
- **Visual Bar Chart**: Dynamic bar chart showing the distribution of presses for each number
- **Probability Analysis**: Calculates and displays the probability (t<sub>n</sub>/N) for each face
- **Deviation Tracking**: Highlights deviations from the expected probability of 1/6 (16.67%)

### User Interface Features

- **Keyboard Shortcuts**: Press keys 1-6 on your keyboard to quickly record throws
- **Visual Feedback**: Buttons provide hover and click animations for better user experience
- **Color-coded Deviations**: 
  - Green: Low deviation (< 0.05)
  - Orange: Medium deviation (0.05 - 0.1)
  - Red: High deviation (> 0.1)
- **Reset Functionality**: Clear all counts and start a new analysis session
- **Save Results**: Export a screenshot of your analysis results

### Design

- **Black Background**: Modern dark theme for comfortable viewing
- **Spaced Layout**: Buttons are well-separated to prevent accidental mis-hits
- **Responsive Design**: Works on both desktop and mobile devices
- **Clean Grid Layout**: Statistics displayed in an organized grid format

## How to Use

1. **Open the Application**: Simply open `index.html` in your web browser
2. **Record Throws**: 
   - Click the numbered buttons (1-6) with your mouse, or
   - Press the corresponding number keys (1-6) on your keyboard
3. **View Analysis**: 
   - Watch the bar chart update in real-time
   - Check the probability grid below to see t<sub>n</sub>/N values and deviations
4. **Reset**: Click the "Reset" button to clear all counts and start fresh
5. **Save**: Click "Save Results" to download a screenshot of your current analysis

## Technical Details

### Files Structure

- `index.html` - Main HTML structure
- `style.css` - Styling and layout
- `script.js` - Application logic and interactivity

### Dependencies

- **html2canvas** (via CDN) - Used for saving screenshots of results

### Statistical Analysis

For each face of the die (1 through 6):
- **t<sub>n</sub>**: Count of presses for that specific number
- **N**: Total number of all presses
- **t<sub>n</sub>/N**: Observed probability for that face
- **Deviation**: |t<sub>n</sub>/N - 1/6| - Absolute difference from expected probability

The expected probability for a fair die is 1/6 ≈ 0.1667 (16.67%) for each face.

## Services and Functions

### Main Functions

1. **Button Press Handler**: Records each button press and updates the count
2. **Display Updater**: Refreshes all UI elements (total count, chart, statistics)
3. **Bar Chart Generator**: Creates and updates visual bar chart representation
4. **Statistics Calculator**: Computes probabilities and deviations for each face
5. **Reset Handler**: Clears all counts and resets the display
6. **Screenshot Saver**: Captures and downloads the current analysis as an image

### Event Handlers

- Mouse click events on dice buttons
- Keyboard events for number keys 1-6
- Reset button click handler
- Save results button click handler

## Browser Compatibility

Works on all modern web browsers that support:
- ES6 JavaScript
- CSS Grid and Flexbox
- HTML5 Canvas API

## License

This project is open source and available for personal and educational use.
