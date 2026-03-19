# CodeByPunia Portfolio

A modern, responsive web developer portfolio with dark/light theme support and backend API integration.

## Features

✨ **Frontend**
- Responsive design (mobile, tablet, desktop)
- Dark/Light theme toggle (saved to localStorage)
- Smooth animations and transitions
- Sticky navigation header
- Scroll-to-top button
- Project showcase with GitHub links
- Contact form with validation
- Skills and expertise section
- Social media links (LinkedIn, GitHub)

⚙️ **Backend**
- Express.js server
- Contact form submission API
- Form data storage (JSON files)
- Optional email notifications
- Portfolio statistics API

## Project Structure

```
training task 1/
├── index.html              # Home page
├── about.html              # About page
├── contact.html            # Contact page
├── task1.css               # Stylesheet with dark/light theme
├── task1.js                # Frontend JavaScript
├── server.js               # Backend Express server
├── package.json            # Backend dependencies
├── .env.example            # Environment variables template
├── submissions/            # Contact form submissions (created on first submission)
└── README.md               # This file
```

## Frontend Usage

### Opening the Portfolio

1. **Static File Server (without backend)**
   - Open `index.html` directly in your browser
   - All features work except contact form submissions are saved locally

2. **With Backend Server**
   - Follow setup instructions below
   - Contact form submissions are saved to files and optionally emailed

### Features

- **Theme Toggle**: Click the moon/sun icon in the top-right corner of the header
- **Navigation**: Use menu buttons (Home, About, Contact)
- **Projects**: View all projects with links to GitHub repositories
- **Contact**: Fill out the form to send a message

## Backend Setup

### Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation

1. **Open terminal in the project directory**

```bash
cd "c:\Users\khush\OneDrive\training task\training task 1"
```

2. **Install dependencies**

```bash
npm install
```

3. **Create environment file**

```bash
# Copy the example file
cp .env.example .env

# For Windows PowerShell:
Copy-Item .env.example .env
```

4. **Configure environment (optional)**

Edit `.env` file to add your email settings:

```
PORT=3000
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

### Running the Backend

1. **Start the server**

```bash
npm start
```

Output:
```
========================================
CodeByPunia Portfolio Server
========================================
✓ Server running on http://localhost:3000
✓ Portfolio: http://localhost:3000/index.html
✓ API: POST http://localhost:3000/api/contact
========================================
```

2. **Access the portfolio**

Open your browser and go to: `http://localhost:3000`

### API Endpoints

#### POST /api/contact
Submit a contact form

**Request Body:**
```json
{
  "name": "Your Name",
  "email": "your@email.com",
  "phone": "+1234567890",
  "subject": "Project Inquiry",
  "message": "Your message here"
}
```

**Success Response:**
```json
{
  "success": true,
  "message": "Thank you for your message! I will get back to you soon."
}
```

**Error Response:**
```json
{
  "error": "Please fill in all required fields"
}
```

#### GET /api/stats
Get portfolio statistics

**Response:**
```json
{
  "projects": 4,
  "technologies": ["HTML5", "CSS3", "JavaScript", "React", "Node.js", "MongoDB"],
  "experience": "2+ years",
  "portfolio_version": "1.0.0"
}
```

## File Locations

### Form Submissions
All contact form submissions are saved in: `submissions/` directory
- File format: `submission_[timestamp].json`
- Each file contains: name, email, phone, subject, message, timestamp

### Example Submission File
```json
{
  "timestamp": "2026-02-23T10:30:45.123Z",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "subject": "Freelance Project",
  "message": "I have a web development project..."
}
```

## Technologies Used

### Frontend
- HTML5 - Structure
- CSS3 - Styling with custom properties and animations
- JavaScript (ES6+) - Interactivity and theme management
- Bootstrap Icons (emoji) - Visual elements

### Backend
- Node.js - Runtime
- Express.js - Server framework
- Nodemailer - Email sending (optional)
- dotenv - Environment variables

## Development

### Run with auto-reload (requires nodemon)

```bash
npm run dev
```

### Project Stats
- 4 Great Projects
- 6+ Technologies
- 2+ Years Experience
- 100% Modern Web Standards

## Portfolio Links

- **GitHub**: https://github.com/Sunitapunia2806
- **LinkedIn**: https://www.linkedin.com/in/sunita-punia-bb2ab0304

## Projects Featured

1. **Study Planner** (Featured)
   - Web-based productivity application
   - HTML, CSS, JavaScript

2. **E-Commerce Website**
   - Full-featured online store
   - HTML, CSS, JavaScript

3. **Face Recognition System**
   - Computer vision application
   - Python, OpenCV, Deep Learning

4. **Project Scheduler & Time Management**
   - Project management system
   - Task scheduling with cost optimization

## Customization

### Change Theme Colors
Edit CSS variables in `task1.css`:
```css
:root {
  --primary-color: #667eea;
  --accent-color: #f093fb;
  --success-color: #48bb78;
}
```

### Modify Portfolio Name
Edit in HTML files:
- Search for "CodeByPunia" and replace with your name
- Update social links in footer

### Add New Projects
Edit `index.html` projects section:
```html
<article class="project-card">
  <div class="project-image placeholder-image">
    <span>🎨 Project Name</span>
  </div>
  <div class="project-content">
    <h3>Project Name</h3>
    <p>Project description...</p>
    <div class="tech-tags">
      <span class="tech-tag">Technology</span>
    </div>
    <a href="link" target="_blank" class="project-link">View on GitHub →</a>
  </div>
</article>
```

## Troubleshooting

### Backend won't start
```bash
# Check Node.js is installed
node --version

# Check port 3000 is available
# If not, change PORT in .env file
```

### Form submissions not working
1. Ensure backend is running (`npm start`)
2. Check browser console for errors
3. Verify all form fields are filled

### Emails not sending
1. Uncomment email configuration in `.env`
2. Use Gmail app password (not regular password)
3. Enable "Less secure app access" in Gmail settings (if needed)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - Feel free to use this portfolio as a template!

## Contact

For inquiries or customizations:
- **Email**: sunitapunia450@example.com
- **LinkedIn**: https://www.linkedin.com/in/sunita-punia-bb2ab0304
- **GitHub**: https://github.com/Sunitapunia2806

---

Made with ❤️ by CodeByPunia
