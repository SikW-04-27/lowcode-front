"use client";
import "./index.css";
import { Tabs } from "antd";
import type { TabsProps } from "antd";
import useDispatch from "@/store/useDispatch";
import InjectionCode from "./components/InjectionCode";
import DSLTreeList from "./components/DSLTreeList";
import ComponentsList from "./components/ComponentsList";

interface PropsType {
  pageId: string;
}
export default function Index(props: PropsType) {
  const { pageId } = props;
  const { comList } = useDispatch();

  const items: TabsProps["items"] = [
    {
      key: "component",
      label: (
        <div style={{ fontSize: "18px", width: "100px", textAlign: "center" }}>
          组件
        </div>
      ),
      children: <ComponentsList />,
    },
    {
      key: "data",
      label: (
        <div style={{ fontSize: "18px", width: "100px", textAlign: "center" }}>
          数据
        </div>
      ),
      children: <DSLTreeList comList={comList} />,
    },
    {
      key: "injection",
      label: (
        <div style={{ fontSize: "18px", width: "100px", textAlign: "center" }}>
          注入
        </div>
      ),
      children: <InjectionCode pageId={pageId} />,
    },
  ];

  return (
    <div className="ComponentsArea">
      <Tabs defaultActiveKey="1" items={items} />
    </div>
  );
}
