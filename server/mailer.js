import nodemailer from 'nodemailer';

function createTransporter() {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: { user, pass },
  });
}

export async function dispatchNotification(db, { submissionRef, recipient, subject, body }) {
  const transporter = createTransporter();
  const targetEmail = recipient || process.env.NOTIFICATION_TO || 'code2projects100@gmail.com';
  let deliveryStatus = 'Logged_No_SMTP';
  let errorMessage = null;

  if (transporter) {
    try {
      await transporter.sendMail({
        from: process.env.SMTP_FROM || 'Coding2Projects <no-reply@coding2projects.com>',
        to: targetEmail,
        subject,
        text: body,
      });
      deliveryStatus = 'Sent';
    } catch (err) {
      deliveryStatus = 'Failed';
      errorMessage = err?.message || 'SMTP send error';
    }
  }

  db.prepare(
    `INSERT INTO email_notifications (submission_ref, recipient, subject, body, delivery_status, error_message)
     VALUES (?, ?, ?, ?, ?, ?)`
  ).run(submissionRef, targetEmail, subject, body, deliveryStatus, errorMessage);

  return { deliveryStatus, errorMessage };
}
