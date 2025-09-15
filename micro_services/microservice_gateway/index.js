const express = require('express');
const http = require('http');

const app = express();
const PORT = 3000;

app.get('/api/hello', (req, res) => {
  const options = {
    hostname: 'localhost',
    port: 3001,
    path: '/',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const data = JSON.stringify({ cmd: 'get_hello' });

  const request = http.request(options, (response) => {
    let responseData = '';

    response.on('data', (chunk) => {
      responseData += chunk;
    });

    response.on('end', () => {
      res.send(responseData);
    });
  });

  request.on('error', (error) => {
    console.error(error);
    res.status(500).send('Error communicating with microservice');
  });

  request.write(data);
  request.end();
});

app.listen(PORT, () => {
  console.log(`Gateway listening on port ${PORT}`);
});
