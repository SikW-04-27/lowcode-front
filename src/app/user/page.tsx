"use client";
import React from "react";
import { Layout, Flex } from "antd";
import UserInfo from "../components/user/UserInfo";
import UserList from "../components/user/UserList";

const { Sider, Content } = Layout;

const siderStyle: React.CSSProperties = {
  backgroundColor: "#fff",
};
const contentStyle: React.CSSProperties = {
  textAlign: "center",
  backgroundColor: "#fff",
  height: "90vh",
};
export default function User() {
  return (
    <Flex className="h-full">
      <Layout className="bg-white">
        <Sider className="bg-white" style={siderStyle} width={400}>
          <UserInfo />
        </Sider>
        <Layout>
          <Content style={contentStyle} className="pt-8 px-4">
            <UserList />
          </Content>
        </Layout>
      </Layout>
    </Flex>
  );
}
