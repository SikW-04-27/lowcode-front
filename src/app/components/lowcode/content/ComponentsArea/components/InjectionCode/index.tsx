import { Button } from "antd";
import { useState } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import store from "@/store";
import { lowcodeAction } from "@/store/actionType";

export default function InjectionCode() {
  const dispatch = store.dispatch;
  const [value, setValue] = useState(`(function injection() {
  return {
    // 请在此处写组件参数
  }
})()`);

  const onChange = (val: string) => {
    setValue(val);
  };

  const confirmUpdateInjection = () => {
    try {
      const injection = eval(value);
      dispatch({ type: lowcodeAction.updateInjectCode, value: injection });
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
