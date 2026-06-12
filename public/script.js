document.addEventListener('DOMContentLoaded', () => {
  const statusBtn = document.getElementById('check-backend');
  const echoBtn = document.getElementById('send-echo');
  const output = document.getElementById('api-output');

  statusBtn?.addEventListener('click', async () => {
    output.textContent = 'Checking...';
    try {
      const res = await fetch('/api/status');
      const json = await res.json();
      output.textContent = JSON.stringify(json, null, 2);
    } catch (err) {
      output.textContent = 'Error: ' + err.message;
    }
  });

  echoBtn?.addEventListener('click', async () => {
    const payload = { message: 'Hello from frontend', time: new Date().toISOString() };
    output.textContent = 'Sending...';
    try {
      const res = await fetch('/api/echo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      output.textContent = JSON.stringify(json, null, 2);
    } catch (err) {
      output.textContent = 'Error: ' + err.message;
    }
  });
});
