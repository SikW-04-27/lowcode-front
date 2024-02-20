"use client";
import "./index.css";
import { Input, Tabs } from "antd";
import type { TabsProps } from "antd";
import attributeMap from "../../componentList/attributeMap";
import { useState } from "react";
import AttributeInput from "./components/AttributeInput";

export default function Index() {
  const getAttributePanel = () => {
    const comName = window.renderCom?.name;
    // 拿到组件对应的属性列表
    const comAttributeList = attributeMap[comName] || [];
    return (
      <div>
        {comAttributeList.map((item, index) => {
          return (
            <div key={index} className="attributeItem">
              <label className="attributeLabel">{item.label}</label>
              <div className="attributeItemValue">
                <AttributeInput
                  {...item}
                  onChange={changeComAttribute(item.value)}
                />
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const changeComAttribute = (value: string) => {
    return (e: any) => {
      let attribute = e;
      if (typeof e === "object") {
        attribute = e.target.value;
      }
      console.log(value, attribute);
      window.renderCom[value] = attribute;
      window.setComList([...window.comList]);
    };
  };

  const items: TabsProps["items"] = [
    {
      key: "attributePanel",
      label: (
        <div style={{ fontSize: "18px", width: "100px", textAlign: "center" }}>
          属性
        </div>
      ),
      children: getAttributePanel(),
    },
    {
      key: "stylePanel",
      label: (
        <div style={{ fontSize: "18px", width: "100px", textAlign: "center" }}>
          样式
        </div>
      ),
      children: "Content of Tab Pane 2",
    },
  ];
  const [update, setUpdate] = useState({});
  const onChange = (value: string) => {
    setUpdate({ a: 123 });
  };

  return (
    <div className="configurationArea">
      <Tabs defaultActiveKey="1" items={items} onChange={onChange} />
    </div>
  );
}
