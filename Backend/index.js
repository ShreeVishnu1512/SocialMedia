import http from 'http';
import app from './app.js';

let port=4000;
const server=http.createServer(app);

server.listen(port,()=>{
    console.log(`Server is listening on port ${port}`);
});