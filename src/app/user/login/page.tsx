"use client";
import React from "react";
import { Button, Form, Input, message } from "antd";
import { login } from "@/request/api";
import { useRouter } from "next/navigation";

type FieldType = {
  userName?: string;
  password?: string;
};

export default function Page() {
  const router = useRouter();

  // 表单提交成功
  const onFinish = (values: any) => {
    login(values)
      .then((res) => {
        message.success("登录成功，正在为您跳转...");
        localStorage.setItem("userInfo", JSON.stringify(res.userInfo));
        localStorage.setItem("token", res.token);
        router.push("/");
      })
      .catch((err) => {
        message.error(err.message || "登录失败");
      });
  };

  const onFinishFailed = () => {
    message.error("请完善信息");
  };

  const toRegister = () => {
    router.push("/user/register");
  };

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
          rules={[{ required: true, message: "请输入用户名!" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item<FieldType>
          label="密码"
          name="password"
          rules={[{ required: true, message: "请输入密码!" }]}
        >
          <Input.Password />
        </Form.Item>

        <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
          <div className="flex items-center">
            <Button type="primary" htmlType="submit">
              登录
            </Button>
            <a
              className="absolute right-0 text-center text-xs"
              onClick={toRegister}
            >
              没有帐号？
            </a>
          </div>
        </Form.Item>
      </Form>
    </div>
  );
}
