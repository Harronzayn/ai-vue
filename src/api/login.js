import request from "../utils/request";

export function login(data) {
  return request.post("/user/login", data);
}

export function getCategrory() {
  return request.get("/knowledge/category/tree");
}

export function getKnowledgeList(params) {
  return request.get("/knowledge/article/page", { params });
}
