const nodemailer = require("nodemailer");

const isMailConfigured = () =>
  Boolean(process.env.MAIL_USER && process.env.MAIL_PASS);

let transporter = null;
const getTransporter = () => {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS, // Gmail App password, not the normal password
      },
    });
  }
  return transporter;
};

// Sends an email through Gmail. If MAIL_USER / MAIL_PASS are not set
// (local development), the message is printed to the server console instead.
const sendMail = async ({ to, subject, text, html }) => {
  if (!isMailConfigured()) {
    console.log("\n================ EMAIL (not sent: MAIL_USER/MAIL_PASS not set) ================");
    console.log(`To: ${to}\nSubject: ${subject}\n\n${text}`);
    console.log("================================================================================\n");
    return;
  }

  const fromName = process.env.MAIL_FROM_NAME || "GoMate";
  await getTransporter().sendMail({
    from: `"${fromName}" <${process.env.MAIL_USER}>`,
    to,
    subject,
    text,
    html,
  });
};

const sendPasswordResetEmail = async (to, username, link) => {
  const subject = "Reset your GoMate password";
  const text =
    `Hi ${username},\n\n` +
    `We received a request to reset your GoMate password.\n` +
    `Open this link to choose a new password (valid for 30 minutes):\n\n${link}\n\n` +
    `If you didn't ask for this, you can ignore this email.`;
  const html = `
    <div style="font-family:Arial,sans-serif;max-width:480px;margin:auto;padding:24px;background:#1c1c1e;color:#f2f2f2;border-radius:12px">
      <h2 style="margin:0 0 12px;color:#d9b65d;letter-spacing:1px">GOMATE</h2>
      <p>Hi ${username},</p>
      <p>We received a request to reset your GoMate password. This link is valid for 30 minutes.</p>
      <p style="text-align:center;margin:28px 0">
        <a href="${link}" style="background:#d9b65d;color:#1c1c1e;padding:12px 22px;border-radius:6px;text-decoration:none;font-weight:bold">
          Reset password
        </a>
      </p>
      <p style="font-size:12px;color:#9c9ca3">If you didn't ask for this, you can ignore this email.</p>
    </div>`;
  await sendMail({ to, subject, text, html });
};

module.exports = { sendMail, sendPasswordResetEmail, isMailConfigured };
