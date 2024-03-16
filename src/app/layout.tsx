"use client";
// import { Inter } from "next/font/google";
import "./globals.css";
import Nav from "./components/lowcode/Nav";
import { Provider } from "react-redux";
import store from "@/store";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { StyleProvider } from "@ant-design/cssinjs";

// const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }} id="app">
        <Provider store={store}>
          <div className="flex h-screen flex-col">
            <AntdRegistry>
              <Nav />
              <StyleProvider hashPriority="high">{children}</StyleProvider>
            </AntdRegistry>
          </div>
        </Provider>
      </body>
    </html>
  );
}
