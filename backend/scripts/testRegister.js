const axios = require('axios');

(async () => {
  try {
    const email = `autotest+${Date.now()}@example.com`;
    const payload = {
      name: 'Auto Tester',
      email,
      password: 'Password123',
      confirmPassword: 'Password123'
    };

    console.log('Posting to /api/auth/register with email:', email);
    const res = await axios.post('http://localhost:5000/api/auth/register', payload, { timeout: 10000 });
    console.log('Response status:', res.status);
    console.log('Response data:', JSON.stringify(res.data, null, 2));
  } catch (err) {
    if (err.response) {
      console.error('HTTP Error status:', err.response.status);
      console.error('HTTP Error data:', JSON.stringify(err.response.data, null, 2));
    } else {
      console.error('Request Error:', err.message);
    }
    process.exit(1);
  }
})();
