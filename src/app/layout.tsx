"use client";
// import { Inter } from "next/font/google";
import "./globals.css";
import Nav from "./components/lowcode/Nav";
import { Provider } from "react-redux";
import store from "@/store";

// const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="m-0">
        <Provider store={store}>
          <div className="flex h-screen flex-col">
            <Nav />
            {children}
          </div>
        </Provider>
      </body>
    </html>
  );
}
