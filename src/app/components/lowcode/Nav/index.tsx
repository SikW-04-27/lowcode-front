"use client";
import { Menu, MenuProps } from "antd";
import "./index.css";
import { useState } from "react";

const items: MenuProps["items"] = [
  {
    label: "低代码",
    key: "mail",
  },
  {
    label: "我的",
    key: "user",
  },
];

export default function Index() {
  const [current, setCurrent] = useState("mail");

  const onClick: MenuProps["onClick"] = (e) => {
    console.log("click ", e);
    setCurrent(e.key);
  };
  return (
    <div
      className="flex justify-between bg-white h-100"
      style={{ backgroundColor: "#001529" }}
    >
      <span className="title">低代码平台</span>
      <Menu
        theme="dark"
        onClick={onClick}
        selectedKeys={[current]}
        mode="horizontal"
        items={items}
      />
    </div>
  );
}
