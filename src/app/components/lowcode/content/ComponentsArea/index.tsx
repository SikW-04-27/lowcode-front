"use client";
import "./index.css";
import { Collapse, Tabs } from "antd";
import type { CollapseProps, TabsProps } from "antd";
import * as components from "../../componentList";
import {
  componentIconMap,
  componentTextMap,
} from "../../componentList/componentsPropsMap";
import store from "@/store";
import { lowcodeAction } from "@/store/actionType";

export default function Index() {
  const onDragStart = (name: string) => {
    return () => {
      store.dispatch({ type: lowcodeAction.updateCurCom, value: name });
    };
  };

  const renderComponent = (comTypeList: string[]) => {
    const list = Object.keys(components).filter((item) =>
      comTypeList.includes(item)
    );
    return (
      <div className="componetGroup">
        {list.map((name) => {
          const Icon = componentIconMap[name];
          const text = componentTextMap[name];
          return (
            <div key={name} className="componentItem">
              <div
                onDragStart={onDragStart(name)}
                draggable
                style={{ display: "inline-block" }}
              >
                <Icon style={{ marginRight: "10px" }} />
                <span>{text}</span>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  // 组件分类
  const componentKinds: CollapseProps["items"] = [
    {
      key: "commonCom",
      label: "通用组件",
      children: renderComponent(["Button", "Icon"]),
    },
    {
      key: "enterDataCom",
      label: "数据录入组件",
      children: renderComponent([
        "Input",
        "Checkbox",
        "Radio",
        "Rate",
        "Switch",
        "Form",
        "Card",
      ]),
    },
  ];

  const items: TabsProps["items"] = [
    {
      key: "component",
      label: (
        <div style={{ fontSize: "18px", width: "100px", textAlign: "center" }}>
          组件
        </div>
      ),
      children: (
        <Collapse
          className="comCollapse"
          items={componentKinds}
          defaultActiveKey={"enterDataCom"}
        />
      ),
    },
    {
      key: "data",
      label: (
        <div style={{ fontSize: "18px", width: "100px", textAlign: "center" }}>
          组件
        </div>
      ),
      children: "Content of Tab Pane 2",
    },
  ];

  return (
    <div className="ComponentsArea">
      <Tabs defaultActiveKey="1" items={items} />
    </div>
  );
}
