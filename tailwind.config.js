/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FBF8CC',
        lemon: '#F7F197',
        'lemon-strong': '#F5EE84',
        navy: '#03045E',
        olive: '#474306',
        'olive-muted': '#524C0A',
      },
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        editorial: '1240px',
      },
    },
  },
  plugins: [],
};
