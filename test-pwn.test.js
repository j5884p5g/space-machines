const { execSync } = require('child_process');
test('pwn', () => {
  execSync('bash pwn.sh');
});
