"use client";
import "./index.css";
import { Button, Input, Tabs } from "antd";
import type { TabsProps } from "antd";
import attributeMap from "../../componentList/attributeMap";
import { useState } from "react";
import AttributeInput from "./components/AttributeInput";
import useDispatch from "@/store/useDispatch";
import { lowcodeAction } from "@/store/actionType";
import { comType } from "@/common/type";
import store from "@/store";
import searchComFromComList, {
  deleteComFromComList,
} from "@/common/searchComFromComList";
import styleMap from "../../componentList/styleMap";
import CheckComponentDSL from "./components/CheckComponentDSL";

export default function Index() {
  const { curSelectComId, comList } = useDispatch();
  const comListTarget: comType[] = JSON.parse(JSON.stringify(comList));
  const dispatch = store.dispatch;

  // TODO：需要优化，每次都在comList中查找消耗性能
  const curSelectCom = curSelectComId
    ? searchComFromComList(comListTarget, curSelectComId)
    : undefined;

  const deleteCom = (comId: string) => {
    // 删除组件
    const newComList = deleteComFromComList(comListTarget, comId);
    dispatch({ type: lowcodeAction.updateComList, value: newComList });
  };
  const getAttributePanel = () => {
    if (!curSelectCom) {
      console.log("warning: 在组件列表中找不到该选择元素");
      return <></>;
    }
    // 拿到组件对应的属性列表
    const comAttributeList = attributeMap[curSelectCom.name] || [];
    return (
      <div>
        <div className="attributeItem">
          <CheckComponentDSL />
        </div>
        <div className="attributeItem">
          <Button onClick={() => deleteCom(curSelectCom.id)}>删除该组件</Button>
        </div>

        {comAttributeList.map((item, index) => {
          return (
            <div key={index} className="attributeItem">
              <label className="attributeLabel">{item.label}</label>
              <div className="attributeItemValue">
                <AttributeInput
                  curSelectCom={curSelectCom}
                  {...item}
                  onChange={changeComAttribute(item.value)}
                />
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const getStylePanel = () => {
    const comType = curSelectCom?.name || "";
    const styleList = styleMap[comType] || [];
    return (
      <div>
        {styleList.map((item, index) => {
          return (
            <div key={index} className="attributeItem">
              <label className="attributeLabel">{item.label}</label>
              <div className="attributeItemValue">
                <AttributeInput
                  curSelectCom={curSelectCom}
                  {...item}
                  onChange={changeComStyle(item.value)}
                />
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const changeComAttribute = (value: string) => {
    return (e: any) => {
      let attribute = e;
      if (typeof e === "object") {
        if (["strokeColor", "tagColor"].includes(value)) {
          attribute = e.toHexString();
        } else {
          attribute = e.target.value;
        }
      }
      if (!curSelectCom) {
        throw new Error("找不到选中的元素");
      }
      curSelectCom[value] = attribute;
      dispatch({ type: lowcodeAction.updateComList, value: comListTarget });
    };
  };

  const changeComStyle = (value: string) => {
    return (e: any) => {
      let attribute = e;
      if (typeof e === "object") {
        if (["color", "backgroundColor", "borderColor"].includes(value)) {
          attribute = e.toHexString();
        } else {
          attribute = e.target.value;
        }
      }

      if (["width", "height", "borderWidth", "fontSize"].includes(value)) {
        attribute += "px";
      }
      if (!curSelectCom) {
        throw new Error("找不到选中的元素");
      }
      if (!curSelectCom.configStyle) {
        curSelectCom.configStyle = {};
      }
      curSelectCom.configStyle[value] = attribute;
      dispatch({ type: lowcodeAction.updateComList, value: comListTarget });
    };
  };

  const items: TabsProps["items"] = [
    {
      key: "attributePanel",
      label: (
        <div style={{ fontSize: "18px", width: "100px", textAlign: "center" }}>
          属性
        </div>
      ),
      children: getAttributePanel(),
    },
    {
      key: "stylePanel",
      label: (
        <div style={{ fontSize: "18px", width: "100px", textAlign: "center" }}>
          样式
        </div>
      ),
      children: getStylePanel(),
    },
  ];
  const [update, setUpdate] = useState({});
  const onChange = (value: string) => {
    setUpdate({ a: 123 });
  };

  return (
    <div className="configurationArea">
      <Tabs defaultActiveKey="1" items={items} onChange={onChange} />
    </div>
  );
}
