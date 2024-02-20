"use client";
import { useRef, useState } from "react";
import "./index.css";
import * as components from "../../componentList";

interface comType {
  name: string;
  id: string;
  style?: any;
}

interface Distance {
  startLeft: number | undefined;
  startTop: number | undefined;
  endLeft: number | undefined;
  endTop: number | undefined;
}

export default function Index() {
  // 画布上的组件列表
  const [comList, setComList] = useState<comType[]>([]);
  // 当前正在拖拽的组件
  const [dragCom, setDragCom] = useState<comType | null>(null);
  const [selectId, setSelectId] = useState<string>("");
  const distance = useRef<Distance>({
    startLeft: void 0,
    startTop: void 0,
    endLeft: void 0,
    endTop: void 0,
  });

  // 拖拽回调
  const onDrop = (e: any) => {
    distance.current.endLeft = e.clientX;
    distance.current.endTop = e.clientY;
    let style: any;
    if (window.nowCom === "renderCom" && dragCom && dragCom.style) {
      // 拖拽画布上现有的组件
      dragCom.style = {
        ...dragCom.style,
        left:
          parseInt(dragCom.style.left) +
          (e.clientX - (distance.current.startLeft || 0)) +
          "px",
        top:
          parseInt(dragCom.style.top) +
          (e.clientY - (distance.current.startTop || 0)) +
          "px",
      };
    } else {
      // 拖拽一个新的组件
      style = {
        position: "absolute",
        left: distance.current.endLeft + "px",
        top: distance.current.endTop + "px",
        zIndex: 100,
      };
      let comId = `comId_${Date.now()}`;
      const com = {
        name: window.nowCom,
        style,
        id: comId,
      };
      comList.push(com);

      window.renderCom = com;
      window.comList = comList;
      window.setComList = setComList;
      setSelectId(comId);
    }
    setComList([...comList]);
  };

  const onDragEnter = (e: any) => {
    e.preventDefault();
  };

  const onDragOver = (e: any) => {
    e.preventDefault();
  };

  // 拖拽开始（画布上现有的组件）
  const onDragStart = (com: comType) => {
    return (e: any) => {
      window.nowCom = "renderCom";
      setDragCom(com);
      // 记录开始位置
      distance.current.startLeft = e.clientX;
      distance.current.startTop = e.clientY;
    };
  };

  const selectCom = (com: comType) => {
    return () => {
      setSelectId(com.id);
      // 挂载在window上，后面会使用redux进行替换
      window.renderCom = com;
      window.comList = comList;
      window.setComList = setComList;
    };
  };

  return (
    <div
      onDrop={onDrop}
      onDragOver={onDragOver}
      onDragEnter={onDragEnter}
      className="canvasArea"
    >
      {comList.map((com) => {
        const Com = components[com.name as keyof typeof components];
        return (
          <div
            key={com.id}
            onClick={selectCom(com)}
            draggable
            onDragStart={onDragStart(com)}
          >
            <div
              className={com.id === selectId ? "selectCom" : ""}
              style={com.style}
            >
              <Com {...com} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
