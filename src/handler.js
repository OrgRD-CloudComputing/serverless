const sentEmails = new Set();

exports.handler = async (event) => {
  console.log("📩 SNS Event:", JSON.stringify(event, null, 2));

  for (const record of event.Records) {
    try {
      const message = JSON.parse(record.Sns.Message);
      const { email, token } = message;

      if (sentEmails.has(email)) {
        console.log(`⚠️ Skipping duplicate email to ${email}`);
        continue;
      }

      const link = `https://${process.env.DOMAIN}/validateEmail?email=${encodeURIComponent(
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

      await ses.send(new SendEmailCommand(params));
      sentEmails.add(email);
      console.log(`✅ Sent verification email to ${email}`);
    } catch (err) {
      console.error("❌ Error sending email:", err);
    }
  }
};
