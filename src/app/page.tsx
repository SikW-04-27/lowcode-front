"use client";
import React, { useEffect, useState } from "react";
import { Layout, Flex, Input } from "antd";
import MyProjectList from "./components/enter/MyProjectList";
import ProjectList from "./components/enter/ProjectList";
import { getAllPage, getUserPages } from "@/request/api";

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
  const [projectList, setProjectList] = useState([]);
  useEffect(() => {
    getAllPage().then((res) => {
      setProjectList(res);
    });
  }, []);
  return (
    <Flex>
      <Layout className="bg-white">
        <Sider className="bg-white" style={siderStyle} width={300}>
          <MyProjectList />
        </Sider>
        <Layout>
          <Content style={contentStyle} className="pt-8 px-4">
            <Input placeholder="搜索社区项目" className="mb-4" />
            <ProjectList projectList={projectList} />
          </Content>
        </Layout>
      </Layout>
    </Flex>
  );
}
