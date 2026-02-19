import React, { useState } from "react";
import { Form, Input, Button, Card, Typography } from "antd";
import { Link } from "react-router-dom";
import { useRegister } from "../../hooks/auth/useRegister";
import { message } from "antd";
import { useNavigate } from "react-router-dom";



const { Title, Text } = Typography;

const Register = () => {
    const navigate = useNavigate();
    const { mutate, isPending } = useRegister();

    const onFinish = (values) => {
        mutate(values, {
            onSuccess: (data) => {
                message.success("Account created successfully 🔥");

                // optional: auto login bhi kar sakte ho
                navigate("/login");
            },
            onError: (error) => {
                message.error(
                    error?.response?.data?.message || "Registration failed"
                );
            },
        });
    };


    return (
        <div style={styles.container}>
            <Card style={styles.card}>
                <Title level={3} style={{ textAlign: "center" }}>
                    Sign Up
                </Title>

                {/* Role Toggle */}

                <Form layout="vertical" onFinish={onFinish}>
                    <Form.Item
                        label="Name"
                        name="name"
                        rules={[{ required: true, message: "Please enter your name" }]}
                    >
                        <Input placeholder="Enter your name" />
                    </Form.Item>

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
                        Register
                    </Button>

                </Form>

                {/* Login Link */}
                <div style={{ textAlign: "center", marginTop: "15px" }}>
                    <Text>
                        You have an account?{" "}
                        <Link to="/login" style={{ color: "#1677ff", fontWeight: 500 }}>
                            Login
                        </Link>
                    </Text>
                </div>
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
    },
    roleContainer: {
        display: "flex",
        gap: "10px",
        marginBottom: "20px",
        justifyContent: "center",
    },
};

export default Register;
