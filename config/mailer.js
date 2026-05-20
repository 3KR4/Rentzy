const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host:   process.env.SMTP_HOST,
  port:   Number(process.env.SMTP_PORT) || 587,
  secure: process.env.SMTP_SECURE === "true",
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});

async function sendMail(to, subject, html) {
  return transporter.sendMail({
    from: `"Rentzy" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
    to, subject, html,
  });
}

async function sendOtpEmail(to, otp) {
  return sendMail(to, "Your Rentzy verification code", `
    <div style="font-family:sans-serif;max-width:480px;margin:auto">
      <h2>Verify your account</h2>
      <p>Your one-time code is:</p>
      <h1 style="letter-spacing:8px;color:#6c63ff">${otp}</h1>
      <p>This code expires in <strong>10 minutes</strong>.</p>
    </div>
  `);
}

async function sendPasswordResetEmail(to, otp) {
  return sendMail(to, "Reset your Rentzy password", `
    <div style="font-family:sans-serif;max-width:480px;margin:auto">
      <h2>Password Reset</h2>
      <p>Use this code to reset your password:</p>
      <h1 style="letter-spacing:8px;color:#6c63ff">${otp}</h1>
      <p>This code expires in <strong>15 minutes</strong>. If you did not request this, ignore this email.</p>
    </div>
  `);
}

module.exports = { sendMail, sendOtpEmail, sendPasswordResetEmail };