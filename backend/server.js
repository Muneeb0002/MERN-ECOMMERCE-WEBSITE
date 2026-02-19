import app from "./src/app.js";
import dotenv from "dotenv";
import User from "./src/models/User.model.js";
import bcrypt from "bcryptjs";

dotenv.config();

const PORT = process.env.PORT || 5000;

// Auto-create admin
const createAdmin = async () => {
  try {
    const adminEmail = "admin@gmail.com";
    const adminExists = await User.findOne({ email: adminEmail });

    if (!adminExists) {
      const hashedPassword = await bcrypt.hash("admin123", 10);
      const admin = await User.create({
        name: "Admin",
        email: adminEmail,
        password: hashedPassword,
        role: "admin",
      });
      console.log("Admin account created:", adminEmail);
    } else {
      console.log("Admin already exists");
    }
  } catch (error) {
    console.error("Admin creation error:", error.message);
  }
};

// Start server
app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);
  await createAdmin();
});
