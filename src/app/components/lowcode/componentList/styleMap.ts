import buttonStyle from "./Button/style";
import formStyle from "./Form/style";
import iconStyle from "./Icon/style";
import { ComStyle } from "./commonType";

interface StyleMap {
  [key: string]: ComStyle[];
}

const styleMap: StyleMap = {
  Button: buttonStyle,
  Form: formStyle,
  Icon: iconStyle,
};

export default styleMap;
