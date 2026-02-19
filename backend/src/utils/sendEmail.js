import nodemailer from "nodemailer";

export const sendOrderEmail = async (userEmail, orderId, totalAmount) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASSWORD, // Wahi 16-digit code
      },
    });

    const mailOptions = {
      from: `"Muneeb Store" ${process.env.EMAIL}`,
      to: userEmail,
      subject: `Order Confirmed - #${orderId}`,
      text: `Shukriya! Aapka order #${orderId} confirm ho gaya hai. Total Amount: RS ${totalAmount}. Hum jald hi isay ship karenge.`,
    };

    await transporter.sendMail(mailOptions);
    console.log("✅ Email sent successfully");
  } catch (error) {
    console.error("❌ Email Error:", error.message);
    // Yahan hum error throw nahi karenge taake order place ho jaye bhale hi email na jaye
  }
};