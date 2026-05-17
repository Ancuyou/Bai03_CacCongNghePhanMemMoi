import api from "./api";

const apiBase = api.defaults.baseURL || "";
const assetBase = apiBase.replace(/\/api\/?$/, "");

export const resolveImageUrl = (url) => {
  if (!url) return "/placeholder.svg";
  if (url.startsWith("http")) return url;
  return `${assetBase}${url}`;
};

