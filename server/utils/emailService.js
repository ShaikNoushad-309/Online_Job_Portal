const nodemailer = require("nodemailer");

const createTransporter = () =>
    nodemailer.createTransport({
        // host: process.env.EMAIL_HOST,
        // port: process.env.EMAIL_PORT,
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });

const sendEmail = async ({ to, subject, html }) => {
    const transporter = createTransporter();
    const mailOptions = {
        from:    `"Job Portal" <${process.env.EMAIL_FROM}>`,
        to,
        subject,
        html,
    };
    const info = await transporter.sendMail(mailOptions);
    console.log(`Email sent: ${info.messageId}`);
    return info;
};

// ── Specific email templates ──────────────────────────────────────

const sendWelcomeEmail = (user) =>
    sendEmail({
        to:      user.email,
        subject: "Welcome to Job Portal!",
        html:    `<h2>Hi ${user.name},</h2><p>Welcome! Your account has been created.</p>`,
    });

const sendPasswordResetEmail = (user, resetUrl) =>
    sendEmail({
        to:      user.email,
        subject: "Password Reset Request",
        html: `
      <h2>Password Reset</h2>
      <p>Click the link below to reset your password (valid for 1 hour):</p>
      <a href="${resetUrl}">${resetUrl}</a>
      <p>If you did not request this, ignore this email.</p>
    `,
    });

const sendApplicationStatusEmail = (applicant, job, status) =>
    sendEmail({
        to:      applicant.email,
        subject: `Application Update: ${job.title}`,
        html: `
      <h2>Application Status Update</h2>
      <p>Hi ${applicant.name},</p>
      <p>Your application for <strong>${job.title}</strong> has been updated to: <strong>${status.toUpperCase()}</strong>.</p>
      <p>Login to your dashboard for more details.</p>
    `,
    });

const sendNewApplicationEmail = (employer, job, applicant) =>
    sendEmail({
        to:      employer.email,
        subject: `New Application for: ${job.title}`,
        html: `
      <h2>New Application Received</h2>
      <p>Hi ${employer.name},</p>
      <p><strong>${applicant.name}</strong> has applied for <strong>${job.title}</strong>.</p>
      <p>Login to review the application.</p>
    `,
    });

module.exports = {
    sendEmail,
    sendWelcomeEmail,
    sendPasswordResetEmail,
    sendApplicationStatusEmail,
    sendNewApplicationEmail,
};