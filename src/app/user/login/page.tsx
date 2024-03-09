"use client";
import React from "react";
import { Button, Checkbox, Form, Input } from "antd";
import { login } from "@/request/api";

const onFinish = (values: any) => {
  login(values).then((res) => {
    console.log(res);

    localStorage.setItem("userInfo", JSON.stringify(res.userInfo));
    localStorage.setItem("token", res.token);
  });
};

const onFinishFailed = (errorInfo: any) => {
  console.log("Failed:", errorInfo);
};

type FieldType = {
  userName?: string;
  password?: string;
};

export default function Page() {
  return (
    <div className="flex justify-center pt-20">
      <Form
        layout="vertical"
        name="basic"
        className="w-80"
        style={{ maxWidth: 600 }}
        initialValues={{ remember: true }}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
      >
        <Form.Item<FieldType>
          label="用户名"
          name="userName"
          rules={[{ required: true, message: "Please input your username!" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item<FieldType>
          label="密码"
          name="password"
          rules={[{ required: true, message: "Please input your password!" }]}
        >
          <Input.Password />
        </Form.Item>

        <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
          <Button type="primary" htmlType="submit">
            登录
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
}
