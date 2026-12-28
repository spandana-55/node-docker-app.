const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/plain'
  });

  res.end('Hello! Node.js Docker CI/CD Application is Running!');
});

server.listen(3000, () => {
  console.log('Server running on port 3000');
});
