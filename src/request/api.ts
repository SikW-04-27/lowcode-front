import { get, post, responseType } from "./http";
import * as pageInfo from "./api/pageInfo";

export function createPage(data: any) {
  return post("pageInfo", data).then((res) => {
    return res.data;
  });
}

export function getAllPage(data?: any) {
  return get("pageInfo", data).then((res) => {
    return res.data;
  });
}
