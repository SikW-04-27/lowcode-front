import buttonAttribute from "./Button/attribute";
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
};

export default attributeMap;
