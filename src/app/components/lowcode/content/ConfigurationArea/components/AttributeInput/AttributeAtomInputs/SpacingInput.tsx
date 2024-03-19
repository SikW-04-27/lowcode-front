import { InputNumber, Select } from "antd";
import { useState } from "react";

type SideType = "top" | "bottom" | "left" | "right";

type SpacingValueType = Record<SideType, number>;

interface PropsType {
  curSelectCom: any;
  value: string;
  onChange: any;
}

const spacingOptions = [
  { value: "top", label: "top" },
  { value: "right", label: "right" },
  { value: "bottom", label: "bottom" },
  { value: "left", label: "left" },
];

const InitialSpacingValue: SpacingValueType = {
  top: 0,
  bottom: 0,
  left: 0,
  right: 0,
};
const Sides: SideType[] = ["top", "right", "bottom", "left"];

const splitValueToSpacingValue = (value: string): SpacingValueType => {
  if (!value) return InitialSpacingValue;

  const spacingArr = value.split(" ");
  const spacingValue: SpacingValueType = { ...InitialSpacingValue };
  if (spacingArr.length !== 4) {
    throw new Error("输入的边距格式不符合[top right bottom left]");
  }
  spacingArr.forEach((val, index) => {
    spacingValue[Sides[index]] = parseInt(val);
  });

  return spacingValue;
};

const generatorSpacingString = (spacingValue: SpacingValueType): string => {
  const spacingSideValue: string[] = [];
  Sides.forEach((side) => {
    spacingSideValue.push(`${spacingValue[side]}px`);
  });
  return spacingSideValue.join(" ");
};

export default function SpacingInput(props: PropsType) {
  const { curSelectCom, value, onChange } = props;
  const initialSpacingValue = splitValueToSpacingValue(
    curSelectCom?.configStyle?.[value] || curSelectCom[value] || ""
  );
  const [spacingValue, setSpacingValue] = useState(initialSpacingValue);
  const [inputValue, setInputValue] = useState(initialSpacingValue.top);
  const [spacingSide, setSpacingSide] = useState<SideType>("top");

  const changeInput = (e: number | null) => {
    let input = 0;
    if (e !== null) {
      input = e;
    }
    setInputValue(input);
    const newSpacingValue = { ...spacingValue, [spacingSide]: input };
    setSpacingValue(newSpacingValue);
    onChange(generatorSpacingString(newSpacingValue));
  };

  const changeSpacing = (side: SideType) => {
    setSpacingSide(side);
    setInputValue(spacingValue[side]);
  };

  return (
    <div className="flex">
      <Select
        style={{ width: 90, marginRight: 10 }}
        value={spacingSide}
        onChange={changeSpacing}
        options={spacingOptions}
      />
      <InputNumber
        style={{ width: 60 }}
        value={inputValue}
        onChange={changeInput}
      />
    </div>
  );
}
