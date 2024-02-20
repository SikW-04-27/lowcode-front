import buttonAttribute from "./Button/attribute";
import inputAttribute from "./Input/attribute";
import { ComAttribute } from "./commonType";

interface AttributeMap {
  [key: string]: ComAttribute[];
}

const attributeMap: AttributeMap = {
  Button: buttonAttribute,
  Input: inputAttribute,
};

export default attributeMap;
