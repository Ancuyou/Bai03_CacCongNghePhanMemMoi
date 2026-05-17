const userModel = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");
const crypto = require("crypto");

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
});

exports.register = async (name, email, password) => {
  const exist = await userModel.findByEmail(email);
  if (exist) throw new Error("Email đã tồn tại");
  const hashed = await bcrypt.hash(password, 10);
  return await userModel.create({ name, email, password: hashed });
};

exports.login = async (email, password) => {
  const user = await userModel.findByEmail(email);
  if (!user) throw new Error("Email không tồn tại");
  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new Error("Sai mật khẩu");
  const token = jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE },
  );
  return { token, user: { id: user.id, name: user.name, email: user.email } };
};

exports.forgotPassword = async (email) => {
  const user = await userModel.findByEmail(email);
  if (!user) return;
  const token = crypto.randomBytes(32).toString("hex");
  const expires = new Date(Date.now() + 3600000); // 1 giờ
  await userModel.updateResetToken(email, token, expires);
  const resetLink = `${process.env.FRONTEND_URL || "http://localhost:5173"}/reset-password?token=${token}`;
  await transporter.sendMail({
    from: '"FullStack App" <noreply@example.com>',
    to: email,
    subject: "Đặt lại mật khẩu",
    html: `<p>Nhấp vào <a href="${resetLink}">đây</a> để đặt lại mật khẩu. Link hết hạn sau 1 giờ.</p>`,
  });
};

exports.resetPassword = async (token, newPassword) => {
  const user = await userModel.findByResetToken(token);
  if (!user) throw new Error("Token không hợp lệ hoặc đã hết hạn");
  const hashed = await bcrypt.hash(newPassword, 10);
  await userModel.updatePassword(user.id, hashed);
  return true;
};
