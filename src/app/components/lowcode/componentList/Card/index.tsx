import { Card } from "antd";
import { ComponentCommonProps } from "../commonType";

interface PropsType extends ComponentCommonProps {
  children?: any;
  caption?: string;
  hoverable?: boolean;
  size?: "default" | "small";
}
export default function Index(props: PropsType) {
  const { children, caption, hoverable, size, configStyle = {} } = props;
  const { bodyPadding = "0px", headerPadding = "0px" } = configStyle;
  return (
    <div>
      <Card
        title={caption || ""}
        hoverable={hoverable}
        size={size}
        style={{ width: "300px", height: "auto", ...configStyle }}
        styles={{
          header: {
            padding: headerPadding,
          },
          body: {
            padding: bodyPadding,
          },
        }}
      >
        {children &&
          children.map((item: any) => {
            return item;
          })}
      </Card>
    </div>
  );
}
