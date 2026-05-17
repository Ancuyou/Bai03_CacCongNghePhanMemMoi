const userService = require("../services/userService");

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    await userService.register(name, email, password);
    res.status(201).json({ message: "Đăng ký thành công" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const data = await userService.login(email, password);
    res.json(data);
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
};

exports.forgotPassword = async (req, res) => {
  try {
    await userService.forgotPassword(req.body.email);
    res.json({
      message: "Nếu email tồn tại, bạn sẽ nhận được link đặt lại mật khẩu.",
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.resetPassword = async (req, res) => {
  try {
    await userService.resetPassword(req.body.token, req.body.password);
    res.json({ message: "Đặt lại mật khẩu thành công" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
