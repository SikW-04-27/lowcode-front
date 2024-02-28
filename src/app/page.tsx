"use client";
import React, { useEffect, useState } from "react";
import { Layout, Flex, Input } from "antd";
import { projectItemInfo } from "@/common/type";
import MyProjectList from "./components/enter/MyProjectList";
import ProjectList from "./components/enter/ProjectList";
import { getAllPage } from "@/request/api";

const { Header, Footer, Sider, Content } = Layout;

const headerStyle: React.CSSProperties = {
  textAlign: "center",
  height: 64,
  paddingInline: 48,
  lineHeight: "64px",
  backgroundColor: "#fff",
};

const contentStyle: React.CSSProperties = {
  textAlign: "center",
  backgroundColor: "#fff",
  height: "90vh",
};

const siderStyle: React.CSSProperties = {
  backgroundColor: "#fff",
};

export default function Page() {
  const data: projectItemInfo[] = [
    {
      id: "1",
      author: "哈哈",
      authorAvatar: "",
      updateTime: "2023-12-2",
      projectDescription: "是一个简单的表单",
      pageName: "表单页面",
    },
    {
      id: "1",
      author: "哈哈",
      authorAvatar: "",
      updateTime: "2023-12-2",
      projectDescription: "是一个简单的表单",
      pageName: "表单页面",
    },
  ];

  const [projectList, setProjectList] = useState([]);
  useEffect(() => {
    getAllPage().then((res) => {
      console.log("111", res.data);
      setProjectList(res.data);
    });
  }, []);
  return (
    <Flex>
      <Layout className="bg-white">
        <Sider className="bg-white" style={siderStyle} width={300}>
          <MyProjectList data={projectList} />
        </Sider>
        <Layout>
          <Content style={contentStyle} className="pt-8 px-4">
            <Input placeholder="搜索社区项目" className="mb-4" />
            <ProjectList projectList={data} />
          </Content>
        </Layout>
      </Layout>
    </Flex>
  );
}
