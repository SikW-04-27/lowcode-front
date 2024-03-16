import { ComStyle } from "../commonType";
const carouselStyle: ComStyle[] = [
  {
    label: "设置宽度",
    value: "width",
    type: "size",
  },
  {
    label: "设置高度",
    value: "height",
    type: "size",
  },
  {
    label: "图片缩放",
    value: "objectFit",
    type: "select",
    options: [
      {
        value: "fill",
        label: "不保持纵横比缩放图片，使图片完全适应",
      },
      {
        value: "contain",
        label: "保持纵横比缩放图片，使图片的长边能完全显示出来",
      },
      {
        value: "cover",
        label: "保持纵横比缩放图片，只保证图片的短边能完全显示出来",
      },
      {
        value: "none",
        label: "保持图片宽高不变",
      },
    ],
    defaultValue: "cover",
  },
];

export default carouselStyle;
