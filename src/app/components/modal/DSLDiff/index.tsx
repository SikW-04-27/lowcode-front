"use client";
import store, { initialStateType } from "@/store";
import { Button, Drawer, Input, message } from "antd";
import { useSelector } from "react-redux";
import { json } from "@codemirror/lang-json";
import CodeMirrorMerge from "react-codemirror-merge";
import { EditorView } from "codemirror";
import { EditorState } from "@codemirror/state";
import { diff3Merge } from "node-diff3";
import { parse, stringify } from "comment-json";
import { useEffect, useRef, useState } from "react";
import { updatePageInfo } from "@/request/api";
import { lowcodeAction } from "@/store/actionType";

const Original = CodeMirrorMerge.Original;
const Modified = CodeMirrorMerge.Modified;

interface PropsType {
  showDSLDiff: boolean;
  setShowDSLDiff: (state: boolean) => void;
  lastestPageDSLStr: string;
}

// 生成 diff 结果
function generateDiff(modified1: string, origin: string, modified2: string) {
  const diff = diff3Merge(modified1, origin, modified2);
  let diffCodeStr = "";
  diff.forEach((part) => {
    if (part.conflict) {
      const conflictArr = [];
      conflictArr.push(...part.conflict.o);
      conflictArr.push(" \n/** 请解决冲突 */");
      conflictArr.push(
        " \n/** 其他版本 <<<<<<<<<<",
        ...part.conflict.a,
        ">>>>>>>>>> */"
      );
      conflictArr.push(
        " \n/** 当前版本 <<<<<<<<<<",
        ...part.conflict.b,
        ">>>>>>>>>> */"
      );
      diffCodeStr += conflictArr.join(" ");
    } else {
      const okArr = part.ok;
      diffCodeStr += okArr?.join(" ");
    }
  });
  return diffCodeStr;
}

export default function DSLDiff(props: PropsType) {
  const dispatch = store.dispatch;
  const { showDSLDiff, setShowDSLDiff, lastestPageDSLStr } = props;
  const { comList, pageInfo } = useSelector((state: initialStateType) => ({
    comList: state.comList,
    pageInfo: state.pageInfo,
  }));
  // 修改完的diff值
  const diffDSL = useRef("[]");
  // 页面初始diff值
  const [defaultDiffDSL, setDefaultDiffDSL] = useState("[]");

  useEffect(() => {
    if (showDSLDiff) {
      const origin = JSON.stringify(pageInfo?.pageDSL, null, 2);
      const modified = JSON.stringify(comList, null, 2);
      // 计算出 diff 并设置页面初始 diff 值
      const res = generateDiff(lastestPageDSLStr, origin, modified);
      diffDSL.current = stringify(parse(res), null, 2);
      setDefaultDiffDSL(stringify(parse(res), null, 2));
    }
  }, [showDSLDiff]);

  const changeModifyDSL = (value: string) => {
    /**
     *  不使用setDefaultDiffDSL修改defaultDiffDSL的原因：
     *  set之后会触发组件重新渲染，重新渲染又会重新执行changeModifyDSL函数
     *  当再编辑器中输入中文时，会出现无限重新渲染，导致changeModifyDSL函数被无限调用造成死循环
     * */

    diffDSL.current = value;
  };

  const merge = () => {
    // 判断 modified 是否还包含有 解决冲突注释 ，没有则可以合并
    try {
      const dsl = JSON.parse(diffDSL.current);
      if (!pageInfo?.id) {
        console.warn("找不到pageId");
        return;
      }
      updatePageInfo(pageInfo.id, { pageDSL: dsl })
        .then((res) => {
          message.success("发布成功");
          // 更新成功则刷新页面
          dispatch({ type: lowcodeAction.updatePageInfo, value: res });
          setShowDSLDiff(false);
        })
        .catch((err) => {
          message.error(err.message);
        });
    } catch {
      message.warning("请解决冲突");
    }
  };

  return (
    <Drawer
      size="large"
      placement="bottom"
      open={showDSLDiff}
      onClose={() => {
        setShowDSLDiff(false);
      }}
      closable={false}
    >
      <div className="flex justify-end">
        <Button onClick={merge}>Merge</Button>
      </div>

      <CodeMirrorMerge>
        <Original
          extensions={[
            json(),
            EditorState.readOnly.of(true),
            EditorView.editable.of(false),
          ]}
          value={JSON.stringify(pageInfo?.pageDSL, null, 2)}
        />
        <Modified
          onChange={changeModifyDSL}
          value={defaultDiffDSL}
          extensions={[EditorView.editable.of(true), json()]}
        />
      </CodeMirrorMerge>
    </Drawer>
  );
}
