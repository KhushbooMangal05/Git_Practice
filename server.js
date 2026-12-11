const express = require('express');
const app = express();

const Routes = require('./routes/routes');

app.use(express.json());

app.use('/api', Routes);  // Line 6

app.listen(3000, () => {
    console.log("Server running");
});