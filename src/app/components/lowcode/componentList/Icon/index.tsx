import { ComponentCommonProps } from "../commonType";

interface propsType extends ComponentCommonProps {
  rotate?: string;
  spin?: boolean;
  type?: string;
}
export default function Index(props: propsType) {
  const { rotate, spin, type, configStyle } = props;
  const IconComponent = require("@ant-design/icons")[type || "HomeOutlined"];
  return (
    <div>
      <IconComponent style={{ ...configStyle }} rotate={rotate} spin={spin} />
    </div>
  );
}
