"use client";
import { useState } from "react";
import "./index.css";

import * as components from "../../componentList";

interface comType {
  comName: string;
  style?: any;
}

export default function Index() {
  const [comList, setComList] = useState<comType[]>([]);
  const onDrop = (e: any) => {
    const endLeft = e.clientX;
    const endTop = e.clientY;
    const style = {
      position: "absolute",
      left: endLeft + "px",
      top: endTop + "px",
      zIndex: 100,
      color: "#000",
    };
    comList.push({
      comName: window.nowCom,
      style,
    });
    setComList([...comList]);
  };

  const onDragEnter = (e: any) => {
    e.preventDefault();
  };

  const onDragOver = (e: any) => {
    e.preventDefault();
  };

  return (
    <div
      onDrop={onDrop}
      onDragOver={onDragOver}
      onDragEnter={onDragEnter}
      className="canvasArea"
    >
      {comList.map((com) => {
        const Com = components[com.comName as keyof typeof components];
        console.log(Com);
        return <Com style={com.style} />;
      })}
    </div>
  );
}
