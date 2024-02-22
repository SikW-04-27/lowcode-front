import { Tag } from "antd";
import { ComponentCommonProps } from "../commonType";

interface PropsType extends ComponentCommonProps {
  tagColor?: string;
  bordered?: boolean;
  caption?: string;
}
export default function Index(props: PropsType) {
  const { tagColor, bordered, caption, configStyle } = props;
  return (
    <div>
      <Tag color={tagColor} bordered={bordered} style={{ ...configStyle }}>
        {caption || "标签"}
      </Tag>
    </div>
  );
}
