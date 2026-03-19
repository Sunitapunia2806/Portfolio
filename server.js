// ======================================
// CODEBYPUNIA - BACKEND SERVER
// ======================================

const express = require('express');
const path = require('path');
const fs = require('fs');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static(path.join(__dirname)));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve HTML files
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/about.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'about.html'));
});

app.get('/contact.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'contact.html'));
});

// Contact form submission
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    // Validation
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ 
        error: 'Please fill in all required fields' 
      });
    }

    // Log form submission
    const timestamp = new Date().toISOString();
    const formData = {
      timestamp,
      name,
      email,
      phone: phone || 'Not provided',
      subject,
      message
    };

    // Save to file
    const logsDir = path.join(__dirname, 'submissions');
    if (!fs.existsSync(logsDir)) {
      fs.mkdirSync(logsDir);
    }

    const fileName = `submission_${Date.now()}.json`;
    fs.writeFileSync(
      path.join(logsDir, fileName),
      JSON.stringify(formData, null, 2)
    );

    // Optional: Send email if configured
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS
        }
      });

      const mailOptions = {
        from: email,
        to: process.env.EMAIL_USER,
        subject: `New Contact Form Submission: ${subject}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, '<br>')}</p>
          <p><small>Submitted on: ${timestamp}</small></p>
        `
      };

      await transporter.sendMail(mailOptions);
    }

    res.json({ 
      success: true, 
      message: 'Thank you for your message! I will get back to you soon.' 
    });

  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({ 
      error: 'An error occurred while processing your request' 
    });
  }
});

// API endpoint to get portfolio stats
app.get('/api/stats', (req, res) => {
  res.json({
    projects: 4,
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Node.js', 'MongoDB'],
    experience: '2+ years',
    portfolio_version: '1.0.0'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n========================================`);
  console.log(`CodeByPunia Portfolio Server`);
  console.log(`========================================`);
  console.log(`✓ Server running on http://localhost:${PORT}`);
  console.log(`✓ Portfolio: http://localhost:${PORT}/index.html`);
  console.log(`✓ API: POST http://localhost:${PORT}/api/contact`);
  console.log(`========================================\n`);
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

module.exports = app;
