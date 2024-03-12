import { ComStyle } from "../commonType";
const viewStyle: ComStyle[] = [
  {
    label: "子元素排列方向",
    value: "flexDirection",
    type: "select",
    options: [
      {
        value: "column",
        label: "垂直",
      },
      {
        value: "row",
        label: "水平",
      },
    ],
    defaultValue: "column",
  },
  {
    label: "内边距",
    value: "padding",
    type: "size",
  },
  {
    label: "外边距",
    value: "margin",
    type: "size",
  },
  {
    label: "宽度",
    value: "width",
    type: "size",
  },
  {
    label: "高度",
    value: "height",
    type: "size",
  },
  {
    label: "子元素主轴排列方式",
    value: "justifyContent",
    type: "select",
    options: [
      {
        value: "center",
        label: "居中",
      },
      {
        value: "space-between",
        label: "首尾元素位于两端",
      },
      {
        value: "space-around",
        label: "每个元素周围分配相同的空间",
      },
    ],
    defaultValue: "center",
  },
  {
    label: "子元素辅轴排列方式",
    value: "alignItems",
    type: "select",
    options: [
      {
        value: "center",
        label: "居中",
      },
      {
        value: "flex-start",
        label: "从flex容器起点开始排列",
      },
      {
        value: "flex-end",
        label: "从flex容器末端开始排列",
      },
    ],
    defaultValue: "center",
  },
];

export default viewStyle;
