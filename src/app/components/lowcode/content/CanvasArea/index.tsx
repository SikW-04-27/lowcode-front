"use client";
import { useRef, useState } from "react";
import "./index.css";
import { componentList as components } from "lowcode-component-library";
import useDispatch from "@/store/useDispatch";
import store, { initialStateType } from "@/store";
import { PageInfo, comType } from "@/common/type";
import { lowcodeAction } from "@/store/actionType";
import searchComFromComList, {
  deleteComFromComList,
} from "@/common/searchComFromComList";
import { Button, message } from "antd";
import { getOnePage, updatePageInfo } from "@/request/api";
import PageInfoSetting from "@/app/components/modal/PageInfoSetting";
import { CloudUploadOutlined, SettingOutlined } from "@ant-design/icons";
import { useSelector } from "react-redux";
import DSLDiff from "@/app/components/modal/DSLDiff";
import errorCode from "@/request/errorCode";

interface Distance {
  startLeft: number | undefined;
  startTop: number | undefined;
  endLeft: number | undefined;
  endTop: number | undefined;
}

interface PropsType {
  pageId: string;
  pageName: string;
  writable: boolean;
}

export default function Index(props: PropsType) {
  const dispatch = store.dispatch;
  const pageId = props.pageId;
  const writable = props.writable;
  // 当前正在拖拽的组件
  const [dragComId, setDragComId] = useState<string>("");
  // const [selectId, setSelectId] = useState<string>("");
  const selectId = useSelector(
    (state: initialStateType) => state.curSelectComId
  );
  const { curCom, comList, injectCode, pageInfo } = useDispatch();
  const comListTarget: comType[] = JSON.parse(JSON.stringify(comList));

  const distance = useRef<Distance>({
    startLeft: void 0,
    startTop: void 0,
    endLeft: void 0,
    endTop: void 0,
  });

  // 拖拽回调
  const onDrop = (e: any) => {
    if (!writable) return;
    distance.current.endLeft = e.clientX;
    distance.current.endTop = e.clientY;
    let style: any;
    if (dragComId) {
      // 拖拽画布上现有的组件
      const dragCom = searchComFromComList(comListTarget, dragComId);
      if (!dragCom) {
        throw new Error("在comList中找不到正在拖拽元素的id");
      }
      dragCom.style = {
        ...dragCom.style,
        left:
          // todo: 此处如果拖拽的不是外层元素，会报错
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

      // setSelectId(comId);
      dispatch({ type: lowcodeAction.updateSelectComId, value: comId });
    }
    dispatch({ type: lowcodeAction.updateComList, value: comListTarget });
  };

  const onDropContainer = (com: comType) => {
    return (e: any) => {
      if (!writable) return;
      const dragCom = searchComFromComList(comListTarget, dragComId);
      if (com.name === "Form" || com.name === "Card" || com.name === "View") {
        if (dragCom && dragCom !== com) {
          const existCom = searchComFromComList(comListTarget, dragCom.id);
          if (existCom) {
            deleteComFromComList(comListTarget, existCom.id);
          }
          if (!com.children) {
            com.children = [];
          }
          delete dragCom.style;
          com.children.push(dragCom);
          dispatch({ type: "updateComList", value: comListTarget });
          e.stopPropagation();
          setDragComId("");
          return;
        } else if (dragCom) {
          return;
        }
        let comId = `comId_${Date.now()}`;
        const comNode = {
          name: curCom as string,
          id: comId,
        };
        if (!com.children) {
          com.children = [];
        }
        com.children.push(comNode);
        dispatch({ type: "updateComList", value: comListTarget });
        e.stopPropagation();
      }
    };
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
      if (!writable) return;
      setDragComId(com.id);
      // 记录开始位置
      distance.current.startLeft = e.clientX;
      distance.current.startTop = e.clientY;
      e.stopPropagation();
    };
  };

  const selectCom = (com: comType) => {
    return (e: any) => {
      if (!writable) return;
      e.stopPropagation();
      // setSelectId(com.id);
      dispatch({ type: lowcodeAction.updateSelectComId, value: com.id });
    };
  };

  const getRenderTargetCom = (com: comType) => {
    const Com = components[com.name as keyof typeof components];
    return (
      <div
        className="comComtainer"
        onDrop={onDropContainer(com)}
        key={com.id}
        onClick={selectCom(com)}
      >
        <div
          draggable
          onDragStart={onDragStart(com)}
          className={com.id === selectId ? "selectCom" : ""}
          style={com.style}
        >
          <Com {...com} injection={injectCode}>
            {com.children &&
              com.children.map((item) => {
                return getRenderTargetCom(item);
              })}
          </Com>
        </div>
      </div>
    );
  };

  const [showDSLDiff, setShowDSLDiff] = useState(false);
  const [lastestPageDSLStr, setLastestPageDSLStr] = useState("");

  const push = () => {
    // 获取当前线上是否有人修改页面
    getOnePage(pageId)
      .then((res: PageInfo) => {
        const lastestPageDSL = res.pageDSL;
        const tempLastestPageDSLStr = JSON.stringify(lastestPageDSL);
        const originPageDSL = pageInfo?.pageDSL;
        const originPageDSLStr = JSON.stringify(originPageDSL);
        if (tempLastestPageDSLStr !== originPageDSLStr) {
          // 说明线上有人更新过页面，需要检查冲突
          setLastestPageDSLStr(JSON.stringify(lastestPageDSL, null, 2));
          setShowDSLDiff(true);
        } else {
          // 说明线上没有更新过页面，可以提交
          updatePageInfo(+pageId, { pageDSL: comListTarget })
            .then((res) => {
              dispatch({ type: lowcodeAction.updatePageInfo, value: res });
              message.success("发布成功");
            })
            .catch((err) => {
              message.error(err.message);
            });
        }
      })
      .catch((err) => {
        message.error(err.message);
      });
  };

  // 是否展示页面信息修改弹窗
  const [showPageInfo, setShowPageInfo] = useState(false);
  const showPageInfoSetting = () => {
    setShowPageInfo(true);
  };

  return (
    <div className="flex flex-col canvasArea">
      <div className="h-12 bg-white flex justify-between items-center">
        <span className="ml-2">{props.pageName}</span>
        {writable && (
          <div>
            <Button
              onClick={push}
              className="bg-emerald-500 mr-2"
              type="primary"
              icon={<CloudUploadOutlined />}
            >
              发布
            </Button>
            <Button
              onClick={showPageInfoSetting}
              className="mr-2"
              type="primary"
              icon={<SettingOutlined />}
            >
              设置
            </Button>
          </div>
        )}
      </div>
      <div
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragEnter={onDragEnter}
        className="canvasArea"
      >
        {comListTarget.map((com) => {
          return getRenderTargetCom(com);
        })}
      </div>
      <PageInfoSetting isShow={showPageInfo} onClose={setShowPageInfo} />
      <DSLDiff
        showDSLDiff={showDSLDiff}
        setShowDSLDiff={setShowDSLDiff}
        lastestPageDSLStr={lastestPageDSLStr}
      ></DSLDiff>
    </div>
  );
}
