export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        lumenor: {
          forest: '#0c3b2e',
          leaf: '#188c5b',
          mint: '#dff6e8',
          ink: '#17231f',
          line: '#dfe9e4',
          amber: '#f5b84b',
          sky: '#3f88c5'
        }
      },
      boxShadow: {
        soft: '0 18px 60px rgba(12, 59, 46, 0.12)'
      }
    }
  },
  plugins: []
};
