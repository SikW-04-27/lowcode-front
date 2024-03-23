"use client";
import "./index.css";
import { Collapse, Dropdown, Tabs, Tree } from "antd";
import type { CollapseProps, TabsProps } from "antd";
import {
  componentList as components,
  componentIconMap,
  componentTextMap,
} from "lowcode-component-library";

import store from "@/store";
import { lowcodeAction } from "@/store/actionType";
import useDispatch from "@/store/useDispatch";
import { comType } from "@/common/type";
import { useState } from "react";
import DSLPanel from "@/app/components/modal/DSLPanel";
import { deleteComFromComList } from "@/common/searchComFromComList";
import InjectionCode from "./components/InjectionCode";

interface PropsType {
  pageId: string;
}
export default function Index(props: PropsType) {
  const { pageId } = props;
  const { comList } = useDispatch();
  const dispatch = store.dispatch;
  const [showDSL, setShowDSL] = useState(false);
  const [selectComId, setSelectComId] = useState("");
  const onDragStart = (name: string) => {
    return () => {
      store.dispatch({ type: lowcodeAction.updateCurCom, value: name });
    };
  };

  const renderComponent = (comTypeList: string[]) => {
    const list = Object.keys(components).filter((item) =>
      comTypeList.includes(item)
    );
    return (
      <div className="componetGroup">
        {list.map((name) => {
          const Icon = componentIconMap[name];
          const text = componentTextMap[name];
          return (
            <div key={name} className="componentItem">
              <div
                onDragStart={onDragStart(name)}
                draggable
                style={{ display: "inline-block" }}
              >
                <Icon style={{ marginRight: "10px" }} />
                <span>{text}</span>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  // 组件分类
  const componentKinds: CollapseProps["items"] = [
    {
      key: "commonCom",
      label: "通用组件",
      children: renderComponent(["Button", "Icon", "FloatButton", "Text"]),
    },
    {
      key: "containerCom",
      label: "容器组件",
      children: renderComponent(["Form", "Card", "View"]),
    },
    {
      key: "enterDataCom",
      label: "数据录入组件",
      children: renderComponent([
        "Input",
        "Checkbox",
        "Radio",
        "Rate",
        "Switch",
        "Tag",
        "Carousel",
      ]),
    },
    {
      key: "feedbackCom",
      label: "反馈组件",
      children: renderComponent(["Alert", "Progress"]),
    },
  ];

  const dropItems = [
    {
      label: "查看DSL",
      key: "showDSL",
    },
    {
      label: "删除该组件",
      key: "deleteCom",
    },
  ];

  const menuOnClick = (comId: string) => {
    const comListTarget = JSON.parse(JSON.stringify(comList));
    return (menuItem: any) => {
      if (menuItem.key === "showDSL") {
        // 展示协议的弹窗
        setShowDSL(true);
        setSelectComId(comId);
      } else if (menuItem.key === "deleteCom") {
        // 删除组件
        const newComList = deleteComFromComList(comListTarget, comId);
        dispatch({ type: lowcodeAction.updateComList, value: newComList });
      }
    };
  };

  const getTreeList = () => {
    const comListTarget = JSON.parse(JSON.stringify(comList));

    const getDslRenderTree = (arr: comType[]) => {
      return arr.map((item) => {
        const node: any = {
          title: (
            <div>
              <Dropdown
                menu={{ onClick: menuOnClick(item.id), items: dropItems }}
                trigger={["contextMenu"]}
              >
                <span
                  onClick={() => {
                    dispatch({
                      type: lowcodeAction.updateSelectComId,
                      value: item.id,
                    });
                  }}
                >{`${item.name}_${item.id.slice(6)}`}</span>
              </Dropdown>
            </div>
          ),
          key: item.id,
        };
        if (item.children) {
          node.children = getDslRenderTree(item.children);
        }
        return node;
      });
    };

    const treeData = [
      {
        title: "组件协议",
        key: "dslRenderTree",
        children: getDslRenderTree(comListTarget),
      },
    ];

    return <Tree className="leftList" showLine={true} treeData={treeData} />;
  };

  const items: TabsProps["items"] = [
    {
      key: "component",
      label: (
        <div style={{ fontSize: "18px", width: "100px", textAlign: "center" }}>
          组件
        </div>
      ),
      children: (
        <Collapse
          className="comCollapse"
          items={componentKinds}
          defaultActiveKey={"enterDataCom"}
        />
      ),
    },
    {
      key: "data",
      label: (
        <div style={{ fontSize: "18px", width: "100px", textAlign: "center" }}>
          数据
        </div>
      ),
      children: getTreeList(),
    },
    {
      key: "injection",
      label: (
        <div style={{ fontSize: "18px", width: "100px", textAlign: "center" }}>
          注入
        </div>
      ),
      children: <InjectionCode pageId={pageId} />,
    },
  ];

  return (
    <div className="ComponentsArea">
      <Tabs defaultActiveKey="1" items={items} />
      <DSLPanel
        showDSL={showDSL}
        setShowDSL={setShowDSL}
        selectComId={selectComId}
      />
    </div>
  );
}
