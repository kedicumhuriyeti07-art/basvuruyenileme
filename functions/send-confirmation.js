const nodemailer = require("nodemailer");

exports.handler = async (event) => {
  const payload = JSON.parse(event.body).payload;
  const { fullName, email } = payload.data;

  // Gmail SMTP ayarları
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: process.env.SMTP_USER, // kedicumhuriyeti07@gmail.com
      pass: process.env.SMTP_PASS  // Google App Password
    }
  });

  const token = encodeURIComponent(email);
  const confirmUrl = `https://senin-site.netlify.app/.netlify/functions/confirm?token=${token}`;

  await transporter.sendMail({
    from: '"Kedi Cumhuriyeti" <kedicumhuriyeti07@gmail.com>',
    to: email,
    subject: "Kedi Cumhuriyeti Hesap Onayı",
    html: `<p>Merhaba ${fullName},</p>
           <p>Onay için <a href="${confirmUrl}">buraya tıklayın</a>.</p>`
  });

  return {
    statusCode: 200,
    body: JSON.stringify({ message: "Onay e‑postası gönderildi" })
  };
};
