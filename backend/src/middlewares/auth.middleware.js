import jwt from "jsonwebtoken";
import User from "../models/User.model.js";

const authMiddleware = async (req, res, next) => {
  console.log("HEADER:", req.headers.authorization);
  console.log("--- DEBUG START ---");
  console.log("Auth Header:", req.headers['authorization']);
  console.log("--- DEBUG END ---");

  // Is line ko check karein
  const authHeader = req.headers.authorization || req.headers.Authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    console.log("Denied! Full Headers received:", req.headers); // Ye log check karein
    return res.status(401).json({ message: "No token, authorization denied" });
  }
  const token = authHeader.split(" ")[1];

  console.log("SECRET:", process.env.JWT_SECRET);

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log("DECODED:", decoded);

    // ✅ FIX HERE
    req.user = await User.findById(decoded.id).select("-password");

    if (!req.user) {
      return res.status(401).json({ message: "User not found" });
    }

    next();
  } catch (error) {
    console.log("JWT ERROR:", error.message);
    return res.status(401).json({ message: "Token is not valid" });
  }
};

export default authMiddleware;
