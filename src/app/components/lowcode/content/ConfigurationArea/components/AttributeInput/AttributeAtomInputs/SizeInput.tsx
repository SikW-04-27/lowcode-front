import { InputNumber, Select } from "antd";
import { useState } from "react";

interface PropsType {
  curSelectCom: any;
  value: string;
  onChange: any;
}

// 切割数字和单位
function splitValueAndUnit(valueWithUnit: string) {
  if (valueWithUnit === "auto") return { num: "", numUnit: "auto" };
  // 使用正则表达式匹配数字和单位
  const match = valueWithUnit.match(/^([0-9.]+)(\D+)$/);

  if (match) {
    const numericValue = match[1]; // 提取数值部分
    const unit = match[2]; // 提取单位部分
    return { num: numericValue, numUnit: unit };
  } else {
    // 如果无法匹配，则返回默认值或者抛出错误，取决于你的需求
    return { num: "", numUnit: "" };
  }
}

function SizeInput(props: PropsType) {
  const { curSelectCom, value, onChange } = props;
  const { num, numUnit } = splitValueAndUnit(
    curSelectCom?.configStyle?.[value] || curSelectCom[value] || "auto"
  );

  const [unit, setUnit] = useState(numUnit);
  const [inputValue, setInputValue] = useState(+num);
  const changeUnits = (e: string) => {
    setUnit(e);
    if (e === "auto") {
      onChange("auto");
    } else {
      onChange(`${inputValue}${e}`);
    }
  };
  const changeInput = (e: number | null) => {
    const attribute = e;
    if (attribute === null) {
      setInputValue(0);
      onChange(`0`);
    } else {
      setInputValue(attribute);
      onChange(`${attribute}${unit}`);
    }
  };

  const sizeUnits = (
    <Select defaultValue="%" value={unit} onChange={changeUnits}>
      <Select.Option value="%">%</Select.Option>
      <Select.Option value="px">px</Select.Option>
      <Select.Option value="auto">auto</Select.Option>
    </Select>
  );
  return (
    <InputNumber
      disabled={unit === "auto"}
      style={{ width: "120px" }}
      value={inputValue}
      addonAfter={sizeUnits}
      onChange={changeInput}
    />
  );
}

export default SizeInput;
