"use client";
import store from "@/store";
import { lowcodeAction } from "@/store/actionType";
import { Collapse, CollapseProps } from "antd";
import {
  componentList as components,
  componentIconMap,
  componentTextMap,
} from "lowcode-component-library";
export default function ComponentsList() {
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
      children: renderComponent(["Button", "Icon", "FloatButton", "Text"]),
    },
    {
      key: "containerCom",
      label: "容器组件",
      children: renderComponent(["Form", "Card", "View"]),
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
        "Tag",
        "Carousel",
      ]),
    },
    {
      key: "feedbackCom",
      label: "反馈组件",
      children: renderComponent(["Alert", "Progress"]),
    },
  ];

  return (
    <Collapse
      className="comCollapse"
      items={componentKinds}
      defaultActiveKey={"enterDataCom"}
    />
  );
}
