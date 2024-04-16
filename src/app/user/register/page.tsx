"use client";
import React, { useState } from "react";
import { Button, Form, Input, Upload, message } from "antd";
import { register } from "@/request/api";
import { PlusOutlined, LoadingOutlined } from "@ant-design/icons";
import type { GetProp, UploadProps } from "antd";
import { FileType, avatarUploadUtils } from "@/common/uploadUtils";
import { useRouter } from "next/navigation";

type FieldType = {
  userName: string;
  password: string;
  email?: string;
  avatar?: string;
};

export default function Page() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string>();

  const onFinish = (values: any) => {
    register(values)
      .then((res) => {
        message.success("注册成功，正在为您跳转到登录页...");
        router.push("/user/login");
      })
      .catch((err) => {
        message.error(err.message || "登录失败");
      });
  };

  const onFinishFailed = () => {
    message.error("请完善信息");
  };

  const handleChange: UploadProps["onChange"] = (info) => {
    if (info.file.status === "uploading") {
      setLoading(true);
      return;
    }
    if (info.file.status === "done") {
      // Get this url from response in real world.
      avatarUploadUtils.getBase64(
        info.file.originFileObj as FileType,
        (url) => {
          setLoading(false);
          setImageUrl(url);
        }
      );
    }
  };

  const toLogin = () => {
    router.push("/user/login");
  };

  const uploadButton = (
    <button style={{ border: 0, background: "none" }} type="button">
      {loading ? <LoadingOutlined /> : <PlusOutlined />}
      <div style={{ marginTop: 8 }}>Upload</div>
    </button>
  );

  const getAvatarUrl = (e: any) => {
    const file = e.file;
    return file?.response?.data?.url;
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
        <Form.Item
          className="text-center"
          name="avatar"
          getValueFromEvent={getAvatarUrl}
        >
          <Upload
            maxCount={1}
            name="file"
            listType="picture-card"
            className="avatar-uploader"
            showUploadList={false}
            action="http://localhost:5000/upload/avatar"
            beforeUpload={avatarUploadUtils.beforeUpload}
            onChange={handleChange}
          >
            {imageUrl ? (
              <img src={imageUrl} alt="avatar" style={{ width: "100%" }} />
            ) : (
              uploadButton
            )}
          </Upload>
        </Form.Item>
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

        <Form.Item<FieldType> label="电子邮箱" name="email">
          <Input />
        </Form.Item>

        <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
          <div className="flex items-center">
            <Button type="primary" htmlType="submit">
              注册
            </Button>
            <a
              className="absolute right-0 text-center text-xs"
              onClick={toLogin}
            >
              已有帐号？
            </a>
          </div>
        </Form.Item>
      </Form>
    </div>
  );
}
