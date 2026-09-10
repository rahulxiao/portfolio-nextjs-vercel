import nodemailer from "nodemailer";
import { smtpConfig } from "@/Config/email.config";
import { type TContactSchema } from "../schemas";

export const contactApi = {
    sendEmail: async (data: TContactSchema) => {
        if (!smtpConfig.auth.user || !smtpConfig.auth.pass) {
            throw new Error(
                "SMTP configuration is missing. Please set SMTP_USER and SMTP_PASS in your .env file."
            );
        }

        const transporter = nodemailer.createTransport({
            host: smtpConfig.host,
            port: smtpConfig.port,
            secure: smtpConfig.secure,
            auth: {
                user: smtpConfig.auth.user,
                pass: smtpConfig.auth.pass,
            },
        });

        const subject = `Portfolio Contact: Message from ${data.name} (${data.service})`;

        const textContent = `
New Contact Message Received:
-----------------------------
Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone || "Not provided"}
Service Interested In: ${data.service}
Time: ${new Date().toLocaleString()}

Message:
${data.message}
`.trim();

        const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f4f4f7; color: #333; margin: 0; padding: 24px; }
    .card { max-width: 580px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.06); border: 1px solid #e2e8f0; }
    .header { background: linear-gradient(135deg, #7c3aed, #2563eb); color: #ffffff; padding: 24px 32px; }
    .header h2 { margin: 0; font-size: 20px; font-weight: 700; }
    .content { padding: 32px; }
    .field { margin-bottom: 18px; }
    .label { font-size: 12px; text-transform: uppercase; color: #64748b; font-weight: 600; margin-bottom: 4px; letter-spacing: 0.5px; }
    .value { font-size: 15px; color: #1e293b; line-height: 1.5; }
    .message-box { background: #f8fafc; border-left: 4px solid #7c3aed; padding: 16px; border-radius: 4px; font-size: 15px; line-height: 1.6; white-space: pre-wrap; color: #334155; }
    .footer { padding: 16px 32px; background: #f8fafc; border-top: 1px solid #e2e8f0; font-size: 12px; color: #94a3b8; text-align: center; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <h2>📬 New Portfolio Inquiry</h2>
    </div>
    <div class="content">
      <div class="field">
        <div class="label">From</div>
        <div class="value"><strong>${data.name}</strong> (&lt;<a href="mailto:${data.email}">${data.email}</a>&gt;)</div>
      </div>
      ${data.phone ? `
      <div class="field">
        <div class="label">Phone</div>
        <div class="value">${data.phone}</div>
      </div>` : ""}
      <div class="field">
        <div class="label">Service Required</div>
        <div class="value"><strong>${data.service}</strong></div>
      </div>
      <div class="field">
        <div class="label">Message</div>
        <div class="message-box">${data.message.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</div>
      </div>
      <div class="field" style="margin-bottom: 0;">
        <div class="label">Received At</div>
        <div class="value" style="font-size: 13px; color: #64748b;">${new Date().toLocaleString()}</div>
      </div>
    </div>
    <div class="footer">
      Sent from your Personal Portfolio Contact Form
    </div>
  </div>
</body>
</html>
`.trim();

        const fromAddress = smtpConfig.from || smtpConfig.auth.user;
        const toAddress = smtpConfig.to || smtpConfig.auth.user;

        const info = await transporter.sendMail({
            from: `"${data.name} via Portfolio" <${fromAddress}>`,
            to: toAddress,
            replyTo: data.email,
            subject,
            text: textContent,
            html: htmlContent,
        });

        return { messageId: info.messageId };
    },
};
