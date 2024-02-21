import buttonAttribute from "./Button/attribute";
import checkboxAttribute from "./Checkbox/attribute";
import iconAttribute from "./Icon/attribute";
import inputAttribute from "./Input/attribute";
import { ComAttribute } from "./commonType";

interface AttributeMap {
  [key: string]: ComAttribute[];
}

const attributeMap: AttributeMap = {
  Button: buttonAttribute,
  Input: inputAttribute,
  Icon: iconAttribute,
  Checkbox: checkboxAttribute,
};

export default attributeMap;
