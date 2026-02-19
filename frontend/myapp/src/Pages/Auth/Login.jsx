import React, { useState } from "react";
import { Form, Input, Button, Card, Typography, message } from "antd";
import { useLogin } from "../../hooks/auth/useLogin.jsx";
import { useNavigate, Link } from "react-router-dom"; // Link import kiya

const { Title, Text } = Typography; // Text extract kiya

const Login = () => {
  const [role, setRole] = useState("user");
  const navigate = useNavigate();
  const { mutate, isPending } = useLogin();

  const onFinish = (values) => {
    mutate({ ...values, role }, {
      onSuccess: (data) => {
        // 🔥 Purane tokens clear karo
        localStorage.removeItem("token");
        localStorage.removeItem("adminToken");

        // 🔥 Role ke hisaab se token save karo
        if (data.user.role === "admin") {
          localStorage.setItem("adminToken", data.token);
          navigate("/admin");
        } else {
          localStorage.setItem("token", data.token);
          navigate("/");
        }

        localStorage.setItem("user", JSON.stringify(data.user));
        message.success("Login successful 🔥");
      },
      onError: (error) => {
        message.error(error?.response?.data?.message || "Login failed");
      },
    });
  };

  return (
    <div style={styles.container}>
      <Card style={styles.card}>
        <Title level={3} style={{ textAlign: "center" }}>
          Login
        </Title>

        {/* Role Selection Buttons */}
        <div style={styles.roleContainer}>
          <Button
            type={role === "admin" ? "primary" : "default"}
            onClick={() => setRole("admin")}
          >
            Admin
          </Button>

          <Button
            type={role === "user" ? "primary" : "default"}
            onClick={() => setRole("user")}
          >
            User
          </Button>
        </div>

        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Please enter your email" },
              { type: "email", message: "Enter valid email" },
            ]}
          >
            <Input placeholder="Enter your email" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please enter your password" }]}
          >
            <Input.Password placeholder="Enter your password" />
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            block
            loading={isPending}
            style={{ marginTop: "10px", height: "45px" }}
          >
            Login
          </Button>

          {/* 🔥 SIGNUP LINK ADDED HERE */}
          <div style={{ textAlign: "center", marginTop: "20px" }}>
            <Text type="secondary">Don't have an account? </Text>
            <Link to="/register" style={{ fontWeight: "bold", color: "#1890ff" }}>
              Sign up
            </Link>
          </div>
        </Form>
      </Card>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f5f5f5",
  },
  card: {
    width: "400px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)", // Thora shadow for better look
  },
  roleContainer: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
    justifyContent: "center",
  },
};

export default Login;