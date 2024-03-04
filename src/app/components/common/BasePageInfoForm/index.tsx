"use client";
import { Avatar, Button, Form, Input, Radio, Space } from "antd";
import { ReadOutlined, LockOutlined } from "@ant-design/icons";
import { useState } from "react";
import { createPage, updatePageInfo } from "@/request/api";

import { useRouter } from "next/navigation";
import { PageInfo } from "@/common/type";
import store from "@/store";
import { lowcodeAction } from "@/store/actionType";

interface PropsType {
  isModify?: boolean;
  pageInfo?: PageInfo | null;
}

export default function BasePageInfoForm(props: PropsType) {
  const { isModify = false, pageInfo } = props;
  const dispatch = store.dispatch;
  const router = useRouter();
  let userInfo: any = localStorage.getItem("userInfo");
  try {
    if (userInfo) {
      userInfo = JSON.parse(userInfo);
    } else {
      userInfo = {};
    }
  } catch {
    console.warn("解析userInfo出问题");
  }
  const [pageName, setPageName] = useState(pageInfo?.pageName || "");
  const [pageDescription, setPageDescription] = useState(
    pageInfo?.pageDescription || ""
  );
  const [isPublic, setIsPublic] = useState(pageInfo?.isPublic || false);

  const confirmCreate = () => {
    createPage({
      pageName,
      pageDescription,
      isPublic,
    }).then((res) => {
      const id = res.id;
      router.push(`/lowcode/${id}`);
    });
  };

  const confirmModify = () => {
    const pageId = pageInfo?.id;
    if (!pageId) return;
    updatePageInfo(pageId, {
      pageName,
      pageDescription,
      isPublic,
    }).then((res) => {
      dispatch({ type: lowcodeAction.updatePageInfo, value: res });
    });
  };
  return (
    <div className={isModify ? "flex" : "flex justify-center"}>
      <div className={isModify ? "w-3/5 pl-5" : "w-3/5 py-5"}>
        {!isModify && (
          <div className="font-semibold text-2xl pb-3">新建你的低代码页面</div>
        )}

        <div className="flex">
          <div className="mb-3 font-semibold ">
            <div className="text-sm mb-2">所有者</div>
            <Avatar
              src={
                isModify
                  ? pageInfo?.author.avatar || ""
                  : userInfo?.author || ""
              }
            />
            <span className="ml-2">
              {isModify
                ? pageInfo?.author.userName || ""
                : userInfo?.userName || ""}
            </span>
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
          {!isModify ? (
            <Button
              type="primary"
              className=" bg-green-600"
              onClick={confirmCreate}
            >
              确认创建
            </Button>
          ) : (
            <Button
              type="primary"
              className=" bg-green-600"
              onClick={confirmModify}
            >
              确认修改
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
