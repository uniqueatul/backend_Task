const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const  connectDB = require('./config/db');

const app = express();

app.use(cors());
app.use(express.json());

connectDB();



app.get('/', (req, res) => {
  res.send('Server is running ');
});

const PORT = 5000;
app.listen(PORT, () => console.log(`server started  on http://localhost:${PORT}`));