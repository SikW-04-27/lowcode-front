import NotFound from "./components/NotFound";
import RemindLogin from "./components/RemindLogin";
import Unauthorized from "./components/Unauthorized";

export type ErrorPageType = "remainLogin" | "unauthorized" | "notFound";

interface PropsType {
  type: ErrorPageType;
  size?: "small" | "large";
  message?: string;
}

export default function ErrorPage(props: PropsType) {
  const { type, size = "small", message = "" } = props;
  const getErrorPage = () => {
    switch (type) {
      case "remainLogin": {
        return <RemindLogin size={size} message={message} />;
      }
      case "unauthorized": {
        return <Unauthorized size={size} message={message} />;
      }
      case "notFound": {
        return <NotFound size={size} message={message} />;
      }
    }
  };
  return getErrorPage();
}
