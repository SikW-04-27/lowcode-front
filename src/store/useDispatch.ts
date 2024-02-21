import { useState, useEffect } from "react";
import store, { initialStateType } from "./index";

export default function useDispatch(): initialStateType {
  const [update, setUpdate] = useState<any>({});

  useEffect(() => {
    store.subscribe(() => {
      setUpdate({ ...update });
    });
  }, []);

  return store.getState();
}
