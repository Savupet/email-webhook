// send_email_webhook.js
const express = require('express');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');

const app = express();
app.use(bodyParser.json());

// === CONFIGURATION ===
// Replace these with your email credentials
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'savupet@gmail.com',        // Your Gmail address
        pass: 'ejujaxwwyjnsmegt'      // App Password (no spaces)
    }
});

// Recipient email
const toEmail = 'savupet@gmail.com';

// === WEBHOOK ENDPOINT ===
app.post('/send-summary', (req, res) => {
    const summary = req.body.summary;
    if (!summary) {
        return res.status(400).send({ error: 'Missing summary in request body' });
    }

    const mailOptions = {
        from: transporter.options.auth.user,
        to: toEmail,
        subject: 'AI Call Summary from Vapi',
        text: summary
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.error('❌ Failed to send email:', error);
            return res.status(500).send({ success: false, error: error.message });
        } else {
            console.log('✅ Email sent successfully:', info.response);
            return res.send({ success: true });
        }
    });
});

// === START SERVER ===
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Webhook server running on port ${PORT}`);
});
