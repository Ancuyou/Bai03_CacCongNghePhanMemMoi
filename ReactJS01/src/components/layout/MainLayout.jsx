import { Layout, Button, Space, Input } from "antd";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const { Header, Content, Footer } = Layout;
export default function MainLayout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2 style={{ color: "#fff", margin: 0, cursor: "pointer" }} onClick={() => navigate("/home")}>
          FullStack App
        </h2>
        <Space>
          {user && (
            <Input.Search
              placeholder="Tim san pham..."
              onSearch={(value) => navigate(`/search?q=${encodeURIComponent(value)}`)}
              style={{ width: 240 }}
              allowClear
            />
          )}
          {user ? (
            <>
              <span style={{ color: "#fff" }}>Xin chào, {user.name}</span>
              <Button
                type="primary"
                onClick={() => navigate("/search")}
              >
                San pham
              </Button>
              <Button
                type="primary"
                danger
                onClick={() => {
                  logout();
                  navigate("/login");
                }}
              >
                Đăng xuất
              </Button>
            </>
          ) : (
            <Button type="primary" onClick={() => navigate("/login")}>
              Đăng nhập
            </Button>
          )}
        </Space>
      </Header>
      <Content style={{ padding: "24px" }}>{children}</Content>
      <Footer style={{ textAlign: "center" }}>
        ©2024 FullStack MySQL Tutorial
      </Footer>
    </Layout>
  );
}
