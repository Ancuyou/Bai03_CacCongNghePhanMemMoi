import { Form, Input, Button, Card, Typography, message } from "antd";
import { useAuth } from "../components/context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    try {
      await login(values);
      navigate("/home");
    } catch (err) {
      message.error(err.response?.data?.error || "Đăng nhập thất bại");
    }
  };

  return (
    <Card title="Đăng nhập" style={{ maxWidth: 400, margin: "50px auto" }}>
      <Form form={form} onFinish={onFinish} layout="vertical">
        <Form.Item name="email" rules={[{ required: true, type: "email" }]}>
          <Input placeholder="Email" />
        </Form.Item>
        <Form.Item name="password" rules={[{ required: true }]}>
          <Input.Password placeholder="Mật khẩu" />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            Đăng nhập
          </Button>
        </Form.Item>
      </Form>
      <Typography.Text>
        <Link to="/register">Đăng ký tài khoản mới</Link> |{" "}
        <Link to="/forgot-password">Quên mật khẩu?</Link>
      </Typography.Text>
    </Card>
  );
}
