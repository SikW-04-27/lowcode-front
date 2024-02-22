import { FloatButton } from "antd";
import { ComponentCommonProps } from "../commonType";

interface PropsType extends ComponentCommonProps {
  caption?: string;
  shape?: "circle" | "square";
  type?: "default" | "primary";
}

export default function Index(props: PropsType) {
  const { caption, shape, type, configStyle } = props;
  const IconComponent = require("@ant-design/icons")[type || "default"];
  return (
    <div>
      <FloatButton
        // 在这里吧fixed定位的值抹掉
        style={{ position: "absolute", ...configStyle }}
        shape={shape}
        icon={type ? <IconComponent /> : null}
      >
        {caption || "按钮"}
      </FloatButton>
    </div>
  );
}
