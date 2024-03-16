import alertStyle from "./Alert/style";
import buttonStyle from "./Button/style";
import cardStyle from "./Card/style";
import carouselStyle from "./Carousel/style";
import floatButtonStyle from "./FloatButton/style";
import formStyle from "./Form/style";
import iconStyle from "./Icon/style";
import inputStyle from "./Input/style";
import progressStyle from "./Progress/style";
import tagStyle from "./Tag/style";
import textStyle from "./Text/style";
import viewStyle from "./View/style";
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
  FloatButton: floatButtonStyle,
  Alert: alertStyle,
  Progress: progressStyle,
  Tag: tagStyle,
  View: viewStyle,
  Text: textStyle,
  Carousel: carouselStyle,
};

export default styleMap;
