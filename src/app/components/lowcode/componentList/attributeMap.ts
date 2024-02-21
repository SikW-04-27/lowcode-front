import buttonAttribute from "./Button/attribute";
import checkboxAttribute from "./Checkbox/attribute";
import iconAttribute from "./Icon/attribute";
import inputAttribute from "./Input/attribute";
import radioAttribute from "./Radio/attribute";
import { ComAttribute } from "./commonType";

interface AttributeMap {
  [key: string]: ComAttribute[];
}

const attributeMap: AttributeMap = {
  Button: buttonAttribute,
  Input: inputAttribute,
  Icon: iconAttribute,
  Checkbox: checkboxAttribute,
  Radio: radioAttribute,
};

export default attributeMap;
