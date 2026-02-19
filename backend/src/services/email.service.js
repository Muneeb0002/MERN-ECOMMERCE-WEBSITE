import nodemailer from "nodemailer";
import dotenv from "dotenv";

// .env file ko load karne ke liye
dotenv.config();

export const sendOrderEmail = async (to, orderId, totalAmount) => {
  try {
    // 1. Transporter banayein
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL, // Aapka Gmail
        pass: process.env.EMAIL_PASSWORD, // Aapka 16-digit App Password
      },
    });

    // Debugging ke liye (Testing ke baad hata dena)
    console.log("Attempting to send email to:", to);

    // 2. Email options
    const mailOptions = {
      from: `"My Store" <${process.env.EMAIL}>`,
      to: to,
      subject: `Order Confirmed! #${orderId}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <h2 style="color: #28a745;">Thank you for your order!</h2>
          <p>Hi there,</p>
          <p>We've received your order and it's being processed. Here are the details:</p>
          <div style="background: #f4f4f4; padding: 15px; border-radius: 8px;">
            <p><strong>Order ID:</strong> ${orderId}</p>
            <p><strong>Total Amount:</strong> Rs. ${totalAmount}</p>
            <p><strong>Payment Method:</strong> Cash on Delivery</p>
          </div>
          <p>We will notify you once your order is shipped.</p>
          <br />
          <p>Regards,<br /><strong>My Store Team</strong></p>
        </div>
      `,
    };

    // 3. Email bhejein
    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Email sent successfully: " + info.response);
    return true;
  } catch (error) {
    console.error("❌ Nodemailer Error:", error.message);
    // Hum error return karenge par throw nahi taake server crash na ho
    return false;
  }
};