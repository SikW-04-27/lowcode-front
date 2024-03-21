import { Button, Input } from "antd";
import { useState } from "react";

interface PropsType {
  curSelectCom: any;
  value: string;
  onChange: any;
}

interface DynamicAttributeSchema {
  type: "dynamic";
  value: any;
}

export default function DynamicAttribute(props: PropsType) {
  const { curSelectCom, value, onChange } = props;
  const [inputValue, setInputValue] = useState(curSelectCom[value]?.value);
  const changeInput = (e: any) => {
    const input = e.target.value;
    setInputValue(input);
  };
  const confirmChange = () => {
    const dynamicValue: DynamicAttributeSchema = {
      type: "dynamic",
      value: inputValue,
    };
    onChange(dynamicValue);
  };
  return (
    <div style={{ width: "200px" }} className="flex">
      <Input addonBefore="dynamic" value={inputValue} onChange={changeInput} />
      <Button className="ml-2" onClick={confirmChange}>
        确认
      </Button>
    </div>
  );
}
