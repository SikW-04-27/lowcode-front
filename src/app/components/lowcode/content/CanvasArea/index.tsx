"use client";
import { useRef, useState } from "react";
import "./index.css";
import * as components from "../../componentList";
import useDispatch from "@/store/useDispatch";
import store from "@/store";
import { comType } from "@/common/type";
import { lowcodeAction } from "@/store/actionType";

interface Distance {
  startLeft: number | undefined;
  startTop: number | undefined;
  endLeft: number | undefined;
  endTop: number | undefined;
}

export default function Index() {
  const dispatch = store.dispatch;
  // 当前正在拖拽的组件
  const [dragComId, setDragComId] = useState<string>("");
  const [selectId, setSelectId] = useState<string>("");

  const { curCom, comList } = useDispatch();
  const comListTarget: comType[] = JSON.parse(JSON.stringify(comList));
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
    if (dragComId) {
      // 拖拽画布上现有的组件
      const dragCom = comListTarget.find(
        (item: comType) => item.id === dragComId
      );
      if (!dragCom) {
        throw new Error("在comList中找不到正在拖拽元素的id");
      }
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
      // 拖拽完清空正在拖拽的id
      setDragComId("");
      dispatch({ type: lowcodeAction.updateSelectComId, value: dragComId });
    } else {
      // 拖拽一个新的组件
      if (!curCom) {
        console.log("没有拖拽组件列表中的组件");
        return;
      }
      style = {
        position: "absolute",
        left: distance.current.endLeft + "px",
        top: distance.current.endTop + "px",
        zIndex: 100,
      };
      let comId = `comId_${Date.now()}`;
      const com = {
        name: curCom,
        style,
        id: comId,
      };
      comListTarget.push(com);

      setSelectId(comId);
      dispatch({ type: lowcodeAction.updateSelectComId, value: comId });
    }
    dispatch({ type: lowcodeAction.updateComList, value: comListTarget });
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
      setDragComId(com.id);
      // 记录开始位置
      distance.current.startLeft = e.clientX;
      distance.current.startTop = e.clientY;
    };
  };

  const selectCom = (com: comType) => {
    return () => {
      setSelectId(com.id);
      dispatch({ type: lowcodeAction.updateSelectComId, value: com.id });
    };
  };

  return (
    <div
      onDrop={onDrop}
      onDragOver={onDragOver}
      onDragEnter={onDragEnter}
      className="canvasArea"
    >
      {comListTarget.map((com) => {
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
