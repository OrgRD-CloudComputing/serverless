// src/handler.js

const sgMail = require("@sendgrid/mail");

// Initialize SendGrid
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

exports.handler = async (event) => {
  console.log("📩 SNS Event:", JSON.stringify(event, null, 2));

  for (const record of event.Records) {
    try {
      const message = JSON.parse(record.Sns.Message);
      const { email, token } = message;

      const verificationLink = `https://${process.env.DOMAIN}/v1/validateEmail?email=${encodeURIComponent(
        email
      )}&token=${token}`;

      const msg = {
        to: email,
        from: process.env.SENDER_EMAIL, // Must match verified domain
        subject: "Verify your Email",
        text: `Hello,\n\nPlease verify your account for ass9 code review:\n${verificationLink}\n\nThis link expires in 1 minute.`,
        html: `
          <p>Hello,</p>
          <p>Please verify your account by clicking the link below:</p>
          <a href="${verificationLink}" target="_blank">${verificationLink}</a>
          <p>This link expires in 1 minute.</p>
        `,
      };

      await sgMail.send(msg);

      console.log(`✅ Sent verification email to ${email}`);
    } catch (err) {
      console.error("❌ SendGrid Error:", err);
    }
  }
};
