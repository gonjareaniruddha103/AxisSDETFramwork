const nodemailer = require('nodemailer');

async function sendExecutionEmail(summary) {
  const { SMTP_HOST, SMTP_PORT = '587', SMTP_USER, SMTP_PASSWORD, REPORT_EMAIL_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD || !REPORT_EMAIL_TO) {
    console.log('Email report skipped: configure SMTP_HOST, SMTP_USER, SMTP_PASSWORD and REPORT_EMAIL_TO.');
    return;
  }
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST, port: Number(SMTP_PORT), secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASSWORD }
  });
  await transporter.sendMail({
    from: SMTP_USER, to: REPORT_EMAIL_TO,
    subject: `ASL Playwright execution: ${summary.status}`,
    text: `Execution finished. Passed: ${summary.passed}, Failed: ${summary.failed}, Skipped: ${summary.skipped}. See CI artifacts / Playwright report for details.`
  });
}

module.exports = { sendExecutionEmail };
