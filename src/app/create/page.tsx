"use client";
import { Button, Form, Input, Radio, Space } from "antd";
import { ReadOutlined, LockOutlined } from "@ant-design/icons";
import { useState } from "react";
import { createPage } from "@/request/api";

import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();
  const [pageName, setPageName] = useState("");
  const [pageDescription, setPageDescription] = useState("");
  const [isPublic, setIsPublic] = useState(false);

  const confirmCreate = () => {
    console.log(pageName, pageDescription, isPublic);
    createPage({
      pageName,
      pageDescription,
      isPublic,
    }).then((res) => {
      const id = res.id;
      router.push(`/lowcode/${id}`);
    });
  };
  return (
    <div className="flex justify-center">
      <div className="w-3/5 py-5">
        <div className="font-semibold text-2xl pb-3">新建你的低代码页面</div>
        <div className="flex">
          <div className="mb-3 font-semibold w-32">
            <div className="text-sm mb-2">所有者</div>
            <Input />
          </div>
          <div className="flex items-end mx-3">
            <span className="text-xl mb-4">/</span>
          </div>
          <div className="mb-3 font-semibold w-32">
            <div className="text-sm mb-2">页面名字</div>
            <Input
              value={pageName}
              onChange={(e) => setPageName(e.target.value)}
            />
          </div>
        </div>

        <div className="mb-3 font-semibold">
          <div className="text-sm mb-2">页面描述</div>
          <Input
            value={pageDescription}
            onChange={(e) => setPageDescription(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <Radio.Group
            value={isPublic}
            onChange={(e) => setIsPublic(e.target.value)}
          >
            <Space direction="vertical">
              <Radio value={true}>
                <div className="flex items-center">
                  <ReadOutlined className="text-2xl mr-2" />
                  <div>
                    <div className=" font-semibold text-sm">公开的</div>
                    <div className="text-stone-700 text-xs">
                      你的页面将被互联网上所有人公开访问
                    </div>
                  </div>
                </div>
              </Radio>
              <Radio value={false}>
                <div className="flex items-center">
                  <LockOutlined className="text-2xl mr-2" />
                  <div>
                    <div className=" font-semibold text-sm">私人的</div>
                    <div className="text-stone-700 text-xs">
                      你的页面只有你自己能访问
                    </div>
                  </div>
                </div>
              </Radio>
            </Space>
          </Radio.Group>
        </div>
        <div className="text-right">
          <Button
            type="primary"
            className=" bg-green-600"
            onClick={confirmCreate}
          >
            确认创建
          </Button>
        </div>
      </div>
    </div>
  );
}
