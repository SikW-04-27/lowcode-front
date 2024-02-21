import buttonStyle from "./Button/style";
import { ComStyle } from "./commonType";

interface StyleMap {
  [key: string]: ComStyle[];
}

const styleMap: StyleMap = {
  Button: buttonStyle,
};

export default styleMap;
