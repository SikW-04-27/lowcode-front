"use client";
import DSLPanel from "@/app/components/modal/DSLPanel";
import { deleteComFromComList } from "@/common/searchComFromComList";
import { comType } from "@/common/type";
import store from "@/store";
import { lowcodeAction } from "@/store/actionType";
import { Dropdown, Tree } from "antd";
import { useState } from "react";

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

interface PropsType {
  comList: comType[];
}
export default function DSLTreeList(props: PropsType) {
  const dispatch = store.dispatch;
  const { comList } = props;
  const [showDSL, setShowDSL] = useState(false);
  const [selectComId, setSelectComId] = useState("");
  const comListTarget = JSON.parse(JSON.stringify(comList));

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

  return (
    <div>
      <Tree className="leftList" showLine={true} treeData={treeData} />
      <DSLPanel
        showDSL={showDSL}
        setShowDSL={setShowDSL}
        selectComId={selectComId}
      />
    </div>
  );
}
