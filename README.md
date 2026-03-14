# 🏫 Student Warden Alert System

A complete college hostel management system with QR code entry, parent notifications, and warden dashboard.

---

## 📁 Project Structure

```
student-warden-alert-system/
│
├── index.html          ← Full React frontend (open in browser)
├── server.js           ← Node.js + Express backend (email server)
├── package.json        ← Node.js dependencies
├── .env.example        ← Environment variable template
├── .env                ← Your actual credentials (create this)
└── README.md           ← This file
```

---

## 🚀 Quick Start

### Step 1: Install Dependencies

```bash
cd student-warden-alert-system
npm install
```

### Step 2: Configure Gmail (for emails)

1. Go to [myaccount.google.com](https://myaccount.google.com)
2. Navigate to **Security → 2-Step Verification → App passwords**
3. Create an App Password for "Mail"
4. Copy the 16-character password

Create a `.env` file:

```bash
cp .env.example .env
```

Edit `.env`:

```env
WARDEN_EMAIL=your_gmail@gmail.com
WARDEN_PASSWORD=abcd efgh ijkl mnop
PORT=3000
```

### Step 3: Start the Backend

```bash
node server.js
```

You should see:
```
🏫 Student Warden Alert System
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ Server running at: http://localhost:3000
📊 Dashboard:         http://localhost:3000/index.html
❤️  Health check:      http://localhost:3000/health
📧 Email: Configured (your@gmail.com)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

### Step 4: Open the Frontend

Open your browser and go to:
```
http://localhost:3000/index.html
```

Or simply double-click `index.html` to open it directly in a browser (emails won't work without the server running).

### Step 5: Login

```
Username: warden
Password: warden123
```

---

## 🌟 Features

### 1. Warden Login
- Secure login page
- Session-based authentication

### 2. Dashboard
- Total students count
- Students inside / outside hostel
- Live countdown to closing time
- Recent activity feed

### 3. Student Registration
- Full student + parent details
- Input validation (name = letters only, phone = 10+ digits, etc.)
- Auto-generates QR code on registration
- Sends confirmation email to student
- Sends notification email to parent

### 4. QR Code Entry System
- Each student has a unique QR code
- Scan with barcode scanner or enter ID manually
- Auto-detects check-in vs check-out
- Late entry detection + parent notification

### 5. Automatic Reminders
- Sends email to all students outside hostel
- Configurable reminder time (default: 15 min before closing)
- Auto-resets daily at midnight
- Manual trigger available from Settings

### 6. Late Entry Detection
- Compares entry time to closing time
- Auto-emails parent with full details
- Also notifies warden email
- Logged in attendance with "Late" badge

### 7. Attendance Log
- Full searchable history
- Filter by: All / Check-ins / Check-outs / Late
- Clear records option

### 8. Student Directory
- View all students with inside/outside status
- View individual QR codes
- Remove students

### 9. Settings
- Configure weekday/weekend opening & closing times
- Set reminder window (minutes before closing)
- Send manual reminders to all outside students
- Backend health status indicator

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Server health check |
| POST | `/send-email` | Send generic email |
| POST | `/api/register-student` | Register student + send emails |
| POST | `/api/late-entry` | Notify parent of late entry |
| POST | `/api/send-reminder` | Send reminder to one student |
| POST | `/api/send-bulk-reminder` | Send reminders to multiple students |

---

## 📧 Email Types

| Email | Recipient | Trigger |
|-------|-----------|---------|
| Registration Confirmation | Student | New registration |
| Registration Notification | Parent | New registration |
| Closing Reminder | Student | X minutes before closing |
| Late Entry Alert | Parent + Warden | Student enters after closing time |

---

## 💡 Tips

- **QR Scanner**: Use a USB barcode scanner for automatic scanning. It will input to the text area and submit on Enter.
- **Manual Scanning**: Type or paste a Student ID in the manual entry field and press Enter or click Scan.
- **Email without server**: Register students first (data saved to localStorage). Start server later to enable emails.
- **Demo mode**: Works fully without `.env` setup — just without email sending.

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18 (CDN), Tailwind CSS (CDN), Vanilla JS |
| Backend | Node.js, Express |
| Email | Nodemailer + Gmail SMTP |
| QR Code | qrcodejs (CDN) |
| Storage | localStorage (students, attendance, settings) |

---

## 🔧 Troubleshooting

**Emails not sending?**
- Make sure `.env` file exists with correct credentials
- Use App Password, not your regular Gmail password
- Enable 2-Step Verification in Google Account first

**Server won't start?**
- Run `npm install` first
- Check port 3000 is not in use

**QR codes not showing?**
- Make sure you have internet connection (CDN scripts)
- Try a different browser

---

## 📞 Support

Contact the hostel warden or IT department for assistance.

---

*College Hostel Management System — Student Warden Alert System v1.0*
