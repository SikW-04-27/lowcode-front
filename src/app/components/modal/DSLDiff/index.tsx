import { initialStateType } from "@/store";
import { Button, Drawer } from "antd";
import { useSelector } from "react-redux";
import { json } from "@codemirror/lang-json";
import CodeMirrorMerge from "react-codemirror-merge";
import { EditorView } from "codemirror";
import { EditorState } from "@codemirror/state";
import { diff3Merge } from "node-diff3";
import { parse, stringify } from "comment-json";
import { useEffect, useState } from "react";

const Original = CodeMirrorMerge.Original;
const Modified = CodeMirrorMerge.Modified;

interface PropsType {
  showDSLDiff: boolean;
  setShowDSLDiff: (state: boolean) => void;
  lastestPageDSLStr: string;
}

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
  const { showDSLDiff, setShowDSLDiff, lastestPageDSLStr } = props;
  const { comList, pageInfo } = useSelector((state: initialStateType) => ({
    comList: state.comList,
    pageInfo: state.pageInfo,
  }));
  const [diff, setDiff] = useState("[]");
  useEffect(() => {
    if (showDSLDiff) {
      const origin = JSON.stringify(pageInfo?.pageDSL, null, 2);
      const modified = JSON.stringify(comList, null, 2);

      const res = generateDiff(lastestPageDSLStr, origin, modified);

      setDiff(res);
    }
  }, [showDSLDiff]);

  const merge = () => {
    // 判断 modified 是否还包含有 解决冲突注释 ，没有则可以合并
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
          value={stringify(parse(diff), null, 2)}
          extensions={[EditorView.editable.of(true), json()]}
        />
      </CodeMirrorMerge>
    </Drawer>
  );
}
