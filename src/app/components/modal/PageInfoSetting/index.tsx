import React, { useState } from "react";
import type { DrawerProps, RadioChangeEvent, TabsProps } from "antd";
import { Button, Drawer, Radio, Space, Tabs } from "antd";
import { PageInfo } from "@/common/type";
import useDispatch from "@/store/useDispatch";
import CollaboratorsPanel from "./CollaboratorsPanel";
import BasePageInfoForm from "../../common/BasePageInfoForm";
import DangerOperators from "./DangerOperators";

interface PropsType {
  isShow: boolean;
  onClose: () => void;
}

export default function PageInfoSetting(props: PropsType) {
  const { isShow, onClose } = props;
  const { pageInfo } = useDispatch();
  console.log(pageInfo);

  const items: TabsProps["items"] = [
    {
      key: "1",
      label: "基础设置",
      children: <BasePageInfoForm isModify pageInfo={pageInfo} />,
    },
    {
      key: "2",
      label: "协作者设置",
      children: <CollaboratorsPanel pageId={pageInfo?.id || -1} />,
    },
    {
      key: "3",
      label: "高危操作",
      children: <DangerOperators pageId={pageInfo?.id || -1} />,
    },
  ];

  return (
    <>
      <Drawer
        title="页面配置"
        placement="bottom"
        closable={false}
        onClose={onClose}
        open={isShow}
      >
        <Tabs tabPosition="left" defaultActiveKey="1" items={items} />
      </Drawer>
    </>
  );
}
