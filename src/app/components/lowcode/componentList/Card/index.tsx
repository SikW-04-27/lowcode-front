import { Card } from "antd";
import { ComponentCommonProps, SizeType } from "../commonType";

interface PropsType extends ComponentCommonProps {
  children?: any;
  caption?: string;
  hoverable?: boolean;
  size?: "default" | "small";
}
export default function Index(props: PropsType) {
  const { children, caption, hoverable, size, configStyle } = props;
  return (
    <div>
      <Card
        title={caption || ""}
        hoverable={hoverable}
        size={size}
        style={{ width: "300px", height: "300px", ...configStyle }}
      >
        {children &&
          children.map((item: any) => {
            return item;
          })}
      </Card>
    </div>
  );
}
