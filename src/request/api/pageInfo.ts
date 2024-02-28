import { post } from "../http";

export function create(data: any) {
  post("pageInfo", data).then((res) => {
    console.log(res);
  });
}
