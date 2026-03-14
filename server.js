// server.js — Student Warden Alert System Backend
require("dotenv").config();
const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname))); // Serve frontend files

// ─── Nodemailer Transporter ───────────────────────────────────────────────────
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.WARDEN_EMAIL,
    pass: process.env.WARDEN_PASSWORD,
  },
});

// ─── Email Templates ──────────────────────────────────────────────────────────

function studentRegistrationTemplate(student) {
  return `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f8fafc; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08);">
      <div style="background: linear-gradient(135deg, #1e3a5f 0%, #2563eb 100%); padding: 32px; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 24px; font-weight: 700; letter-spacing: -0.5px;">🏫 College Hostel</h1>
        <p style="color: rgba(255,255,255,0.8); margin: 8px 0 0; font-size: 14px;">Student Registration Confirmation</p>
      </div>
      <div style="padding: 32px; background: white;">
        <p style="color: #374151; font-size: 16px; margin: 0 0 24px;">Dear <strong>${student.name}</strong>,</p>
        <p style="color: #6b7280; font-size: 15px; line-height: 1.6; margin: 0 0 24px;">
          Welcome to the College Hostel Management System! Your registration has been successfully completed.
        </p>
        <div style="background: #f0f9ff; border: 1px solid #bae6fd; border-radius: 8px; padding: 20px; margin: 0 0 24px;">
          <h3 style="color: #0369a1; margin: 0 0 16px; font-size: 14px; text-transform: uppercase; letter-spacing: 0.05em;">Your Registration Details</h3>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 6px 0; color: #6b7280; font-size: 14px; width: 40%;">Student Name</td><td style="padding: 6px 0; color: #111827; font-size: 14px; font-weight: 600;">${student.name}</td></tr>
            <tr><td style="padding: 6px 0; color: #6b7280; font-size: 14px;">Student ID</td><td style="padding: 6px 0; color: #111827; font-size: 14px; font-weight: 600;">${student.studentId}</td></tr>
            <tr><td style="padding: 6px 0; color: #6b7280; font-size: 14px;">Phone</td><td style="padding: 6px 0; color: #111827; font-size: 14px; font-weight: 600;">${student.phone}</td></tr>
          </table>
        </div>
        <div style="background: #fef3c7; border: 1px solid #fcd34d; border-radius: 8px; padding: 16px; margin: 0 0 24px;">
          <p style="color: #92400e; font-size: 14px; margin: 0;">
            <strong>📱 QR Code:</strong> Your unique QR code for hostel entry has been generated. Please use it to scan at the hostel gate.
          </p>
        </div>
        <p style="color: #6b7280; font-size: 14px; line-height: 1.6; margin: 0;">
          Please ensure you follow hostel rules and return before the closing time. For any queries, contact the hostel warden.
        </p>
      </div>
      <div style="background: #f8fafc; padding: 20px; text-align: center; border-top: 1px solid #e5e7eb;">
        <p style="color: #9ca3af; font-size: 13px; margin: 0;">College Hostel Management System</p>
      </div>
    </div>
  `;
}

function parentRegistrationTemplate(student) {
  return `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f8fafc; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08);">
      <div style="background: linear-gradient(135deg, #1e3a5f 0%, #2563eb 100%); padding: 32px; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 24px; font-weight: 700;">🏫 College Hostel</h1>
        <p style="color: rgba(255,255,255,0.8); margin: 8px 0 0; font-size: 14px;">Parent Notification — Student Registration</p>
      </div>
      <div style="padding: 32px; background: white;">
        <p style="color: #374151; font-size: 16px; margin: 0 0 16px;">Dear <strong>${student.parentName}</strong>,</p>
        <p style="color: #6b7280; font-size: 15px; line-height: 1.6; margin: 0 0 24px;">
          This is to inform you that your ward has been successfully registered in the College Hostel Management System.
        </p>
        <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 20px; margin: 0 0 24px;">
          <h3 style="color: #15803d; margin: 0 0 16px; font-size: 14px; text-transform: uppercase;">Student Details</h3>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 6px 0; color: #6b7280; font-size: 14px; width: 40%;">Student Name</td><td style="padding: 6px 0; color: #111827; font-size: 14px; font-weight: 600;">${student.name}</td></tr>
            <tr><td style="padding: 6px 0; color: #6b7280; font-size: 14px;">Student ID</td><td style="padding: 6px 0; color: #111827; font-size: 14px; font-weight: 600;">${student.studentId}</td></tr>
            <tr><td style="padding: 6px 0; color: #6b7280; font-size: 14px;">Student Phone</td><td style="padding: 6px 0; color: #111827; font-size: 14px; font-weight: 600;">${student.phone}</td></tr>
            <tr><td style="padding: 6px 0; color: #6b7280; font-size: 14px;">Student Email</td><td style="padding: 6px 0; color: #111827; font-size: 14px; font-weight: 600;">${student.email}</td></tr>
          </table>
        </div>
        <p style="color: #6b7280; font-size: 14px; line-height: 1.6; margin: 0 0 16px;">
          You will receive automatic notifications in the following situations:
        </p>
        <ul style="color: #6b7280; font-size: 14px; line-height: 2; margin: 0 0 24px; padding-left: 20px;">
          <li>If your ward enters the hostel after the permitted closing time</li>
          <li>Important hostel announcements</li>
        </ul>
        <p style="color: #6b7280; font-size: 14px; line-height: 1.6; margin: 0;">
          For any concerns, please contact the hostel warden directly.
        </p>
      </div>
      <div style="background: #f8fafc; padding: 20px; text-align: center; border-top: 1px solid #e5e7eb;">
        <p style="color: #9ca3af; font-size: 13px; margin: 0;">College Hostel Management System</p>
      </div>
    </div>
  `;
}

function lateEntryTemplate(student, entryTime, closingTime) {
  return `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f8fafc; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08);">
      <div style="background: linear-gradient(135deg, #7f1d1d 0%, #dc2626 100%); padding: 32px; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 24px; font-weight: 700;">⚠️ Late Entry Alert</h1>
        <p style="color: rgba(255,255,255,0.85); margin: 8px 0 0; font-size: 14px;">College Hostel Management System</p>
      </div>
      <div style="padding: 32px; background: white;">
        <p style="color: #374151; font-size: 16px; margin: 0 0 16px;">Dear <strong>${student.parentName}</strong>,</p>
        <p style="color: #6b7280; font-size: 15px; line-height: 1.6; margin: 0 0 24px;">
          This is to inform you that your ward entered the hostel after the allowed closing time.
        </p>
        <div style="background: #fef2f2; border: 2px solid #fca5a5; border-radius: 8px; padding: 20px; margin: 0 0 24px;">
          <h3 style="color: #dc2626; margin: 0 0 16px; font-size: 14px; text-transform: uppercase;">Late Entry Details</h3>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; color: #6b7280; font-size: 14px; width: 45%;">Student Name</td><td style="padding: 8px 0; color: #111827; font-size: 14px; font-weight: 700;">${student.name}</td></tr>
            <tr><td style="padding: 8px 0; color: #6b7280; font-size: 14px;">Student ID</td><td style="padding: 8px 0; color: #111827; font-size: 14px; font-weight: 700;">${student.studentId}</td></tr>
            <tr style="background: #fef2f2;"><td style="padding: 8px 0; color: #6b7280; font-size: 14px;">Entry Time</td><td style="padding: 8px 0; color: #dc2626; font-size: 15px; font-weight: 700;">${entryTime}</td></tr>
            <tr><td style="padding: 8px 0; color: #6b7280; font-size: 14px;">Permitted Closing Time</td><td style="padding: 8px 0; color: #111827; font-size: 14px; font-weight: 700;">${closingTime}</td></tr>
          </table>
        </div>
        <p style="color: #6b7280; font-size: 14px; line-height: 1.6; margin: 0 0 16px;">
          Please contact the hostel warden if you need further information.
        </p>
        <div style="background: #f0f9ff; border-radius: 8px; padding: 16px; margin: 0;">
          <p style="color: #0369a1; font-size: 14px; margin: 0;"><strong>Hostel Warden</strong><br>College Hostel Management System</p>
        </div>
      </div>
      <div style="background: #f8fafc; padding: 20px; text-align: center; border-top: 1px solid #e5e7eb;">
        <p style="color: #9ca3af; font-size: 13px; margin: 0;">This is an automated notification. Please do not reply to this email.</p>
      </div>
    </div>
  `;
}

function reminderTemplate(student, closingTime, minutesLeft) {
  return `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f8fafc; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08);">
      <div style="background: linear-gradient(135deg, #78350f 0%, #f59e0b 100%); padding: 32px; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 24px; font-weight: 700;">🔔 Hostel Closing Reminder</h1>
        <p style="color: rgba(255,255,255,0.85); margin: 8px 0 0; font-size: 14px;">Please return to hostel immediately</p>
      </div>
      <div style="padding: 32px; background: white;">
        <p style="color: #374151; font-size: 16px; margin: 0 0 16px;">Dear <strong>${student.name}</strong>,</p>
        <div style="background: #fffbeb; border: 2px solid #fcd34d; border-radius: 8px; padding: 20px; margin: 0 0 24px; text-align: center;">
          <p style="color: #92400e; font-size: 22px; font-weight: 700; margin: 0 0 8px;">⏰ ${minutesLeft} minutes remaining!</p>
          <p style="color: #78350f; font-size: 16px; margin: 0;">Hostel gate will close at <strong>${closingTime}</strong></p>
        </div>
        <p style="color: #6b7280; font-size: 15px; line-height: 1.6; margin: 0 0 16px;">
          The hostel gate will close in <strong>${minutesLeft} minutes</strong>. Please return to the hostel immediately to avoid a late entry record.
        </p>
        <p style="color: #6b7280; font-size: 14px; line-height: 1.6; margin: 0;">
          Late entry will result in automatic notification to your parents and warden.
        </p>
      </div>
      <div style="background: #f8fafc; padding: 20px; text-align: center; border-top: 1px solid #e5e7eb;">
        <p style="color: #9ca3af; font-size: 13px; margin: 0;">College Hostel Management System — Automated Reminder</p>
      </div>
    </div>
  `;
}

// ─── API Routes ───────────────────────────────────────────────────────────────

// Health Check
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Student Warden Alert System is running",
    timestamp: new Date().toISOString(),
    emailConfigured: !!(process.env.WARDEN_EMAIL && process.env.WARDEN_PASSWORD),
  });
});

// Generic Send Email
app.post("/send-email", async (req, res) => {
  const { to, subject, html, text } = req.body;

  if (!to || !subject || (!html && !text)) {
    return res.status(400).json({ success: false, error: "Missing required fields: to, subject, html/text" });
  }

  try {
    const info = await transporter.sendMail({
      from: `"College Hostel Warden" <${process.env.WARDEN_EMAIL}>`,
      to,
      subject,
      html: html || `<p>${text}</p>`,
    });
    res.json({ success: true, messageId: info.messageId });
  } catch (err) {
    console.error("Email error:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Student Registration Email
app.post("/api/register-student", async (req, res) => {
  const student = req.body;
  const errors = [];

  // Validation
  if (!student.name || !/^[a-zA-Z\s]+$/.test(student.name)) errors.push("Name must contain letters only");
  if (!student.studentId || !/^[a-zA-Z0-9]+$/.test(student.studentId)) errors.push("Student ID must be alphanumeric");
  if (!student.email || !student.email.includes("@")) errors.push("Invalid student email");
  if (!student.phone || student.phone.replace(/\D/g, "").length < 10) errors.push("Phone must be at least 10 digits");
  if (!student.parentName || !/^[a-zA-Z\s]+$/.test(student.parentName)) errors.push("Parent name must contain letters only");
  if (!student.parentEmail || !student.parentEmail.includes("@")) errors.push("Invalid parent email");
  if (!student.parentPhone || student.parentPhone.replace(/\D/g, "").length < 10) errors.push("Parent phone must be at least 10 digits");

  if (errors.length > 0) return res.status(400).json({ success: false, errors });

  try {
    // Send to student
    await transporter.sendMail({
      from: `"College Hostel Warden" <${process.env.WARDEN_EMAIL}>`,
      to: student.email,
      subject: "Hostel Registration Confirmed — Welcome!",
      html: studentRegistrationTemplate(student),
    });

    // Send to parent
    await transporter.sendMail({
      from: `"College Hostel Warden" <${process.env.WARDEN_EMAIL}>`,
      to: student.parentEmail,
      subject: `Hostel Registration Notification — ${student.name}`,
      html: parentRegistrationTemplate(student),
    });

    res.json({ success: true, message: "Registration emails sent to student and parent" });
  } catch (err) {
    console.error("Registration email error:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Late Entry Notification
app.post("/api/late-entry", async (req, res) => {
  const { student, entryTime, closingTime } = req.body;

  if (!student || !entryTime || !closingTime) {
    return res.status(400).json({ success: false, error: "Missing required fields" });
  }

  try {
    await transporter.sendMail({
      from: `"College Hostel Warden" <${process.env.WARDEN_EMAIL}>`,
      to: student.parentEmail,
      subject: `⚠️ Late Hostel Entry Notification — ${student.name}`,
      html: lateEntryTemplate(student, entryTime, closingTime),
    });

    // Also notify warden
    await transporter.sendMail({
      from: `"College Hostel System" <${process.env.WARDEN_EMAIL}>`,
      to: process.env.WARDEN_EMAIL,
      subject: `Late Entry Alert: ${student.name} (${student.studentId})`,
      html: lateEntryTemplate(student, entryTime, closingTime),
    });

    res.json({ success: true, message: "Late entry notification sent to parent and warden" });
  } catch (err) {
    console.error("Late entry email error:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Reminder Email
app.post("/api/send-reminder", async (req, res) => {
  const { student, closingTime, minutesLeft } = req.body;

  if (!student || !closingTime || minutesLeft === undefined) {
    return res.status(400).json({ success: false, error: "Missing required fields" });
  }

  try {
    await transporter.sendMail({
      from: `"College Hostel Warden" <${process.env.WARDEN_EMAIL}>`,
      to: student.email,
      subject: `🔔 Hostel Closing in ${minutesLeft} Minutes — Return Now!`,
      html: reminderTemplate(student, closingTime, minutesLeft),
    });

    res.json({ success: true, message: `Reminder sent to ${student.email}` });
  } catch (err) {
    console.error("Reminder email error:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Bulk Reminder (send to all outside students)
app.post("/api/send-bulk-reminder", async (req, res) => {
  const { students, closingTime, minutesLeft } = req.body;

  if (!students || !Array.isArray(students) || students.length === 0) {
    return res.status(400).json({ success: false, error: "No students provided" });
  }

  const results = { sent: 0, failed: 0, errors: [] };

  for (const student of students) {
    try {
      await transporter.sendMail({
        from: `"College Hostel Warden" <${process.env.WARDEN_EMAIL}>`,
        to: student.email,
        subject: `🔔 Hostel Closing in ${minutesLeft} Minutes — Return Now!`,
        html: reminderTemplate(student, closingTime, minutesLeft),
      });
      results.sent++;
    } catch (err) {
      results.failed++;
      results.errors.push({ student: student.name, error: err.message });
    }
  }

  res.json({ success: true, results });
});

// ─── Start Server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🏫 Student Warden Alert System`);
  console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
  console.log(`✅ Server running at: http://localhost:${PORT}`);
  console.log(`📊 Dashboard:         http://localhost:${PORT}/index.html`);
  console.log(`❤️  Health check:      http://localhost:${PORT}/health`);

  if (!process.env.WARDEN_EMAIL || !process.env.WARDEN_PASSWORD) {
    console.log(`\n⚠️  WARNING: Email not configured!`);
    console.log(`   Copy .env.example to .env and fill in your Gmail credentials.`);
  } else {
    console.log(`\n📧 Email: Configured (${process.env.WARDEN_EMAIL})`);
  }
  console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`);
});
