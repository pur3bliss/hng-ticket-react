🎟️ HNG Stage 2 — Ticket Management Web App (React Version)
🧩 Overview

This is the React implementation of the HNG Stage 2 Task — a multi-framework Ticket Management Web App.
It includes a landing page, authentication system (login/signup), dashboard, and full ticket CRUD functionality (Create, Read, Update, Delete).

🚀 Live Demo

Live URL: https://aquamarine-kitten-3a2d7a.netlify.app/

GitHub Repository: https://github.com/pur3bliss/hng-ticket-react

⚙️ Setup Instructions
1. Clone the Repository
git clone https://github.com/pur3bliss/hng-ticket-react.git
cd hng-ticket-react

2. Install Dependencies
npm install

3. Run the Development Server
npm run dev


Then open http://localhost:5173
 in your browser.

4. Build for Production
npm run build

🔐 Authentication

Authentication is simulated using localStorage with the key: ticketapp_session.

Login and Signup forms include validation and display inline error messages or toasts for invalid inputs.

Unauthorized users attempting to access protected routes are redirected to /auth/login.

📊 Features

✅ Landing Page — Includes hero section with wavy SVG, decorative circles, and call-to-action buttons.
✅ Authentication — Login and Signup forms with validation and notifications.
✅ Dashboard — Shows total, open, and resolved ticket counts.
✅ Ticket Management — Full CRUD operations with real-time validation and visual feedback.
✅ Error Handling — Inline and toast messages for all input or access errors.
✅ Responsive Design — Works across mobile, tablet, and desktop.
✅ Accessibility — Semantic HTML, clear contrast, focus states, and alt text.

🎨 Design Rules

Max width: 1440px, centered layout.

Wavy SVG and decorative circles consistent across all pages.

Status colors:

open → Green

in_progress → Amber

closed → Gray

👤 Example Test Credentials
Email	Password
test@example.com
	123456
🧱 Frameworks & Libraries Used

React 18

React Router DOM

Vite

LocalStorage for session management

Toast/Notification (optional custom or library)

CSS for layout and responsiveness
