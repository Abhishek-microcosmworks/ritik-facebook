// src/features/posts/services/post.api.js
import api from "../../../services/axios";

export async function getAllPosts() {
  const res = await api.get("/posts");
  return res.data; // assuming backend wraps data with { data: [...] }
}

export async function getPublicPosts() {
  const res = await api.get("/posts/public");
  return res.data;
}

export async function getMyPosts() {
  const res = await api.get("/posts/me");
  return res.data;
}

export async function createPost(formData) {
  const res = await api.post("/posts", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
}
