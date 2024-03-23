import { Button } from "antd";
import { useState } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import store, { initialStateType } from "@/store";
import { lowcodeAction } from "@/store/actionType";
import { updatePageInfo } from "@/request/api";
import { useSelector } from "react-redux";

interface PropsType {
  pageId: string;
}

const InitInjection = `(function injection() {
  return {
    // 请在此处输入注入参数
  }
})()`;

export default function InjectionCode(props: PropsType) {
  const { pageId } = props;
  const dispatch = store.dispatch;
  const pageInfo = useSelector((state: initialStateType) => state.pageInfo);
  const [value, setValue] = useState(pageInfo?.injection || InitInjection);

  const onChange = (val: string) => {
    setValue(val);
  };

  const confirmUpdateInjection = () => {
    try {
      const injection = eval(value);
      // 在 redux 中存对象，用于实时更新低代码页面的动态参数
      dispatch({ type: lowcodeAction.updateInjectCode, value: injection });
      // 更新 redux 的 pageInfo 的 injection 字符串，用于初始化
      updatePageInfo(+pageId, { injection: value }).then((res) => {
        dispatch({ type: lowcodeAction.updatePageInfo, value: res });
      });
    } catch (error) {
      console.error("无法将字符串转换为 JSON：", error);
    }
  };
  return (
    <div>
      <Button className="mb-2" onClick={confirmUpdateInjection}>
        确认更新
      </Button>
      <CodeMirror
        theme="light"
        extensions={[javascript()]}
        value={value}
        height="200px"
        onChange={onChange}
      />
    </div>
  );
}
