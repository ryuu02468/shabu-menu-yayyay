const express = require('express');
const app = express();

// Changed from 3000 to 8080
const PORT = 8080; 

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Your Node.js server is successfully running on port 8080!');
});

app.listen(PORT, () => {
    console.log(`Server is running on: http://localhost:${PORT}`);
});

