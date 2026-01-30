import jwt from "jsonwebtoken";
import User from "../models/User.js";
// authorization - xác minh  user là ai
export const protectedRoute = (req, res, next) => {
  try {
    // lấy token từ header
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1]; // Bearer <token>
    if (!token) {
      return res.status(401).json({ message: "Không tìm thấy accessToken" });
    }
    // xác nhận token hợp lệ
    jwt.verify(
      token,
      process.env.ACCESS_TOKEN_SECRET,
      async (err, decodeUser) => {
        if (err) {
          console.log(err);
          return res
            .status(403)
            .json({ message: "Access token hoặc không đúng" });
        }
        // tìm user
        const user = await User.findById(decodeUser.userId).select(
          "-hashedPassword",
        );
        if (!user) {
          return res
            .status(404)
            .json({ message: " Người dùng không tồn tại!" });
        }
        // trả user về trong req
        req.user = user;
        next();
      },
    );
  } catch (error) {
    console.log("Lỗi khi xác định JWT trong authMiddleware", error);
    return res.status(500).json({ message: "Lỗi hệ thống" });
  }
};
