/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'source-code': ['"Source Code Pro"', 'monospace'],// Add Source Code Pro as custom font
      },
      colors: {
        primary: '#0a010f', // Dark purple as primary color
        secondary: '#e61244', // Vibrant pinkish red as secondary color
        deepPurple: '#170621' // Deep purple for additional styling
      },
    },
  },
  plugins: [],
}

