exports.getHome = (req, res) => {
  res.json({
    message: `Chào mừng ${req.user.name} đến với trang chủ!`,
    data: req.user,
  });
};
