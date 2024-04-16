"use client";
import { Avatar, Button, Input, Radio, Space, message } from "antd";
import { ReadOutlined, LockOutlined } from "@ant-design/icons";
import { useState } from "react";
import { createPage, getDSLWithTag, updatePageInfo } from "@/request/api";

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
  const [pageTag, setPageTag] = useState("");
  const [pageDSL, setPageDSL] = useState([]);

  const usePageTag = () => {
    if (!pageTag) {
      message.warning("请输入页面tag");
      return;
    }
    getDSLWithTag(pageTag)
      .then((res) => {
        message.success("获取页面DSL成功");
        setPageDSL(res);
      })
      .catch((err) => {
        message.error(err.message || "获取页面DSL失败");
      });
  };

  const confirmCreate = () => {
    if (!pageName) {
      message.error("请输入页面名字");
      return;
    }
    createPage({
      pageName,
      pageDescription,
      isPublic,
      pageDSL,
    })
      .then((res) => {
        const id = res.id;
        message.success("创建成功,正在为您跳转...");
        router.push(`/lowcode/${id}`);
      })
      .catch((err) => {
        message.error(err.message || "创建失败");
      });
  };

  const confirmModify = () => {
    if (!pageName) {
      message.error("请输入页面名字");
      return;
    }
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
                  : userInfo?.avatar || ""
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
        {!isModify ? (
          <div className="mb-3 font-semibold">
            <div className="text-sm mb-2">是否复制已有页面 （可选）</div>
            <div className="flex">
              <Input
                placeholder="请在此输入页面tag"
                onChange={(e) => setPageTag(e.target.value)}
              />
              <Button className="ml-6" onClick={usePageTag}>
                引入页面
              </Button>
            </div>
          </div>
        ) : (
          <></>
        )}

        <div className="mb-3 font-semibold">
          <div className="text-sm mb-2">页面描述（可选）</div>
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
