import React, { Dispatch, SetStateAction, memo } from "react";
import type { TabsProps } from "antd";
import { Drawer, Tabs } from "antd";
import CollaboratorsPanel from "./CollaboratorsPanel";
import BasePageInfoForm from "../../common/BasePageInfoForm";
import DangerOperators from "./DangerOperators";
import { useSelector } from "react-redux";
import { initialStateType } from "@/store";

interface PropsType {
  isShow: boolean;
  onClose: Dispatch<SetStateAction<boolean>>;
}

function PageInfoSetting(props: PropsType) {
  const { isShow = false, onClose = () => {} } = props;
  const pageInfo = useSelector((state: initialStateType) => state.pageInfo);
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
        onClose={() => onClose(false)}
        open={isShow}
      >
        <Tabs tabPosition="left" defaultActiveKey="1" items={items} />
      </Drawer>
    </>
  );
}

export default memo(PageInfoSetting);
