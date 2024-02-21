import { comType } from "./type";

export default function searchComFromComList(
  comList: comType[],
  comId: string
): comType | undefined {
  for (let i = 0; i < comList.length; i++) {
    const com = comList[i];
    if (com.id === comId) {
      return com;
    } else {
      if (com.children) {
        const res = searchComFromComList(com.children, comId);
        if (res) return res;
      }
    }
  }
  return undefined;
}
