import { ComAttribute } from "../commonType";
const carouselAttribute: ComAttribute[] = [
  {
    label: "是否自动播放",
    value: "autoplay",
    type: "switch",
  },
  {
    label: "动画效果函数",
    value: "effect",
    type: "select",
    options: [
      {
        value: "scrollx",
      },
      {
        value: "fade",
      },
    ],
    defaultValue: "scrollx",
  },
  {
    label: "点击图片是否放大",
    value: "preview",
    type: "switch",
  },
  {
    label: "是否展示指示点",
    value: "dots",
    type: "switch",
  },
  {
    label: "展示图片",
    value: "images",
    type: "imagesUpload",
  },
];

export default carouselAttribute;
