const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(express.static('public'));

app.post('/track', (req, res) => {
    const phoneNumber = req.body.phoneNumber;
    res.json({
        status: 'Tracking active',
        number: phoneNumber,
        time: new Date().toLocaleString()
    });
});

app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
});