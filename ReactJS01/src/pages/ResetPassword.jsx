import { Form, Input, Button, Card, message } from "antd";
import api from "../components/utils/api";
import { useSearchParams, useNavigate } from "react-router-dom";

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    if (!token) return message.error("Thiếu token đặt lại mật khẩu");
    try {
      await api.post("/auth/reset-password", {
        token,
        password: values.password,
      });
      message.success("Đặt lại mật khẩu thành công!");
      navigate("/login");
    } catch (err) {
      message.error(err.response?.data?.error || "Token không hợp lệ");
    }
  };

  if (!token)
    return (
      <Card style={{ maxWidth: 400, margin: "50px auto" }}>
        Link không hợp lệ hoặc đã hết hạn.
      </Card>
    );

  return (
    <Card
      title="Đặt lại mật khẩu"
      style={{ maxWidth: 400, margin: "50px auto" }}
    >
      <Form form={form} onFinish={onFinish} layout="vertical">
        <Form.Item name="password" rules={[{ required: true, min: 6 }]}>
          <Input.Password placeholder="Mật khẩu mới" />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            Xác nhận
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
}
