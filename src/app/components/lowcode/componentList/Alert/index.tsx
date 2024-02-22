import { Alert } from "antd";
import { ComponentCommonProps } from "../commonType";
interface PropsType extends ComponentCommonProps {
  type?: "success" | "info" | "warning" | "error";
  message?: string;
  showIcon?: boolean;
  description?: string;
}
export default function Index(props: PropsType) {
  const { type, message, showIcon, description, configStyle } = props;
  return (
    <div>
      <Alert
        style={{ ...configStyle }}
        showIcon={showIcon}
        description={description}
        type={type || "success"}
        message={message || "Success Text"}
      />
    </div>
  );
}
