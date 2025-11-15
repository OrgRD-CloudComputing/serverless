// src/handler.js
const { SESClient, SendEmailCommand } = require("@aws-sdk/client-ses");

// ✅ Create global SES client
const ses = new SESClient({ region: process.env.AWS_REGION || "us-east-1" });

exports.handler = async (event) => {
  console.log("📩 SNS Event:", JSON.stringify(event, null, 2));

  for (const record of event.Records) {
    try {
      const message = JSON.parse(record.Sns.Message);
      const { email, token } = message;

      const link = `https://${process.env.DOMAIN}/v1/validateEmail?email=${encodeURIComponent(
        email
      )}&token=${token}`;

      const params = {
        Source: process.env.SOURCE_EMAIL,
        Destination: { ToAddresses: [email] },
        Message: {
          Subject: { Data: "Verify your email" },
          Body: {
            Text: {
              Data: `Hello,\n\nPlease verify your account by clicking:\n${link}\n\nThis link expires in 1 minute.`,
            },
          },
        },
      };

      // ✅ Send the email
      await ses.send(new SendEmailCommand(params));

      console.log(`✅ Sent verification email to ${email}`);
    } catch (err) {
      console.error("❌ Error sending email:", err);
    }
  }
};
