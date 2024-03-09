"use client";
import { Menu, MenuProps } from "antd";
import "./index.css";
import { useState } from "react";
import { useRouter } from "next/navigation";

const items: MenuProps["items"] = [
  {
    label: "主页",
    key: "/",
  },
  {
    label: "我的",
    key: "/user",
  },
];

export default function Index() {
  const [current, setCurrent] = useState("/");
  const router = useRouter();

  const onClick: MenuProps["onClick"] = (e) => {
    setCurrent(e.key);
    router.push(e.key);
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
