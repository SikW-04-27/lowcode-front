"use client";
import React from "react";
import { Layout, Flex } from "antd";
import MyProjectList from "./components/enter/MyProjectList";
import ProjectList from "./components/enter/ProjectList";

const { Sider, Content } = Layout;

const contentStyle: React.CSSProperties = {
  textAlign: "center",
  backgroundColor: "#fff",
  height: "90vh",
};

const siderStyle: React.CSSProperties = {
  backgroundColor: "#fff",
};

export default function Page() {
  return (
    <Flex>
      <Layout className="bg-white">
        <Sider className="bg-white" style={siderStyle} width={300}>
          <MyProjectList />
        </Sider>
        <Layout>
          <Content style={contentStyle} className="pt-8 px-4">
            <ProjectList />
          </Content>
        </Layout>
      </Layout>
    </Flex>
  );
}
