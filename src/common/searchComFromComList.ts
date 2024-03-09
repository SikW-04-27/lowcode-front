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

export function deleteComFromComList(
  comList: comType[],
  comId: string
): comType[] {
  // 寻找目标节点的索引
  const targetIndex = comList.findIndex((child) => child.id === comId);

  if (targetIndex !== -1) {
    // 找到目标节点，从子节点列表中删除它
    comList.splice(targetIndex, 1);
  } else {
    // 递归处理子节点
    comList = comList.map((child) => {
      const children = child.children;
      if (!children) return child;
      child.children = deleteComFromComList(children, comId);
      return child;
    });
  }

  return comList;
}
