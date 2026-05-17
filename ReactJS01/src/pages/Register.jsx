import { Form, Input, Button, Card, message } from "antd";
import { useAuth } from "../components/context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    try {
      await register(values);
      navigate("/login");
    } catch (err) {
      message.error(err.response?.data?.error || "Đăng ký thất bại");
    }
  };

  return (
    <Card title="Đăng ký" style={{ maxWidth: 400, margin: "50px auto" }}>
      <Form form={form} onFinish={onFinish} layout="vertical">
        <Form.Item name="name" rules={[{ required: true }]}>
          <Input placeholder="Họ tên" />
        </Form.Item>
        <Form.Item name="email" rules={[{ required: true, type: "email" }]}>
          <Input placeholder="Email" />
        </Form.Item>
        <Form.Item name="password" rules={[{ required: true, min: 6 }]}>
          <Input.Password placeholder="Mật khẩu" />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            Đăng ký
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
}
