import { get, post } from "../http";

export function create(data: any) {
  return post("pageInfo", data).then((res) => {
    return res.data;
  });
}

export function getAllPage(data: any) {
  return get("pageInfo", data).then((res) => {
    return res.data;
  });
}
