import { get } from "./http";
import * as pageInfo from "./api/pageInfo";

export function getAllPage() {
  return get("pageInfo");
}
