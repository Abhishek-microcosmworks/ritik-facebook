// middlewares/auth.middleware.js
import jwt from "jsonwebtoken";
import AuthToken from "../models/auth-token.model.js";
import User from "../models/user.model.js";

export async function authenticate(req, res, next) {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.substring(7) : null;

    if (!token) {
      return res.status(401).json({ message: "Unauthorized: Missing token" });
    }

    // ✅ Check if token exists and is not revoked
    const stored = await AuthToken.findOne({ token, revoked: false });
    if (!stored) {
      return res.status(401).json({ message: "Invalid or revoked token" });
    }

    // ✅ Verify token
    const payload = jwt.verify(token, process.env.JWT_SECRET || "dev_secret");
    const userId = payload.sub || payload.id; // handle both formats

    // ✅ Find user who is active and not soft-deleted
    const user = await User.findOne({
      _id: userId,
      status: "active",
      isDeleted: { $ne: true },
    });

    if (!user) {
      return res.status(401).json({ message: " User is deleted" });
    }

    // ✅ Attach to request
    req.user = user;
    req.tokenRecord = stored;
    next();
  } catch (err) {
    console.error("Auth Error:", err.message);
    return res.status(401).json({ message: "Unauthorized: Invalid token" });
  }
}
