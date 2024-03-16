import alertAttribute from "./Alert/attribute";
import buttonAttribute from "./Button/attribute";
import cardAttribute from "./Card/attribute";
import carouselAttribute from "./Carousel/attribute";
import checkboxAttribute from "./Checkbox/attribute";
import floatButtonAttribute from "./FloatButton/attribute";
import formAttribute from "./Form/attribute";
import iconAttribute from "./Icon/attribute";
import inputAttribute from "./Input/attribute";
import progressAttribute from "./Progress/attribute";
import radioAttribute from "./Radio/attribute";
import rateAttribute from "./Rate/attribute";
import switchAttribute from "./Switch/attribute";
import tagAttribute from "./Tag/attribute";
import textAttribute from "./Text/attribute";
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
  Rate: rateAttribute,
  Switch: switchAttribute,
  Form: formAttribute,
  Card: cardAttribute,
  FloatButton: floatButtonAttribute,
  Alert: alertAttribute,
  Progress: progressAttribute,
  Tag: tagAttribute,
  Text: textAttribute,
  Carousel: carouselAttribute,
};

export default attributeMap;
