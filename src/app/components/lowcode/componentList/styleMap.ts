import buttonStyle from "./Button/style";
import cardStyle from "./Card/style";
import formStyle from "./Form/style";
import iconStyle from "./Icon/style";
import inputStyle from "./Input/style";
import { ComStyle } from "./commonType";

interface StyleMap {
  [key: string]: ComStyle[];
}

const styleMap: StyleMap = {
  Button: buttonStyle,
  Form: formStyle,
  Icon: iconStyle,
  Input: inputStyle,
  Card: cardStyle,
};

export default styleMap;
