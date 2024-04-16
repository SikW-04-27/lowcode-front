"use client";
import { updateUserInfo } from "@/request/api";
import {
  Avatar,
  Button,
  Form,
  Input,
  Upload,
  UploadProps,
  message,
} from "antd";
import { useState } from "react";
import { PlusOutlined, LoadingOutlined } from "@ant-design/icons";
import { FileType, avatarUploadUtils } from "@/common/uploadUtils";

type FieldType = {
  userName: string;
  email?: string;
  avatar?: string;
};

export default function UserInfo() {
  const localUserInfo = localStorage.getItem("userInfo") || "{}";
  const curUserInfo = JSON.parse(localUserInfo);
  const [userInfo, setUserInfo] = useState(curUserInfo);
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string>(curUserInfo.avatar);
  const [isEdit, setIsEdit] = useState(false);

  // 确认更新用户信息
  const confirmUpdate = (form: FieldType) => {
    updateUserInfo(form)
      .then((res) => {
        const userInfo = JSON.stringify(res);
        localStorage.setItem("userInfo", userInfo);
        setUserInfo(res);
        setIsEdit(false);
      })
      .catch((err) => {
        message.error(err.message || "更新用户信息失败");
      });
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

  const getAvatarUrl = (e: any) => {
    const file = e.file;
    return file?.response?.data?.url;
  };

  const uploadButton = (
    <button style={{ border: 0, background: "none" }} type="button">
      {loading ? <LoadingOutlined /> : <PlusOutlined />}
      <div style={{ marginTop: 8 }}>Upload</div>
    </button>
  );

  return (
    <div className="flex justify-center pt-20 h-full">
      {!isEdit ? (
        <div className="text-center mb-4">
          <Avatar size={100} src={imageUrl} />
          <div className="text-lg mb-4 font-medium">
            用户名：{userInfo.userName}
          </div>
          <div className="text-lg mb-4 font-medium">邮箱: {userInfo.email}</div>
          <Button onClick={() => setIsEdit(true)}>修改用户信息</Button>
        </div>
      ) : (
        <Form
          layout="vertical"
          name="basic"
          className="w-80"
          style={{ maxWidth: 600 }}
          initialValues={userInfo}
          onFinish={confirmUpdate}
          // autoComplete="off"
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
              <div className="text-center">
                {imageUrl ? (
                  <img src={imageUrl} alt="avatar" style={{ width: "100%" }} />
                ) : (
                  uploadButton
                )}
              </div>
            </Upload>
          </Form.Item>
          <Form.Item<FieldType>
            label="用户名"
            name="userName"
            rules={[{ required: true, message: "请输入用户名" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item<FieldType> label="电子邮箱" name="email">
            <Input />
          </Form.Item>

          <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
            <Button type="primary" htmlType="submit">
              修改个人信息
            </Button>
          </Form.Item>
        </Form>
      )}
    </div>
  );
}
