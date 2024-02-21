import { ComAttribute } from "../commonType";

const inputAttribute: ComAttribute[] = [
  {
    label: "标签",
    value: "label",
    type: "input",
  },
  {
    label: "设置输入框默认内容",
    value: "placeholder",
    type: "input",
  },
  {
    label: "设置禁用",
    value: "disabled",
    type: "switch",
  },
  {
    label: "设置最大长度",
    value: "maxLength",
    type: "input",
  },
  {
    label: "是否展示字数",
    value: "showCount",
    type: "switch",
  },
  {
    label: "设置输入框大小",
    value: "size",
    type: "select",
    options: [
      {
        value: "large",
      },
      {
        value: "middle",
      },
      {
        value: "small",
      },
    ],
    defaultValue: "middle",
  },
];

export default inputAttribute;
