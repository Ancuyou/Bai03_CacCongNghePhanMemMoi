import { Form, Input, Button, Card, message } from "antd";
import api from "../components/utils/api";
import { useNavigate } from "react-router-dom"; // Thêm navigate nếu muốn tự động chuyển trang

export default function ForgotPassword() {
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const onFinish = async (values) => {
    try {
      await api.post("/auth/forgot-password", values);
      message.success("Đã gửi link đặt lại mật khẩu vào email của bạn!");
      form.resetFields();

      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      message.error(err.response?.data?.error || "Gửi email thất bại");
    }
  };

  return (
    <Card title="Quên mật khẩu" style={{ maxWidth: 400, margin: "50px auto" }}>
      <Form form={form} onFinish={onFinish} layout="vertical">
        <Form.Item name="email" rules={[{ required: true, type: "email" }]}>
          <Input placeholder="Email đã đăng ký" />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            Gửi yêu cầu
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
}
