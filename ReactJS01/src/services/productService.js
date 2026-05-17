import api from "../components/utils/api";

export const productAPI = {
  getHomepage: () => api.get("/products"),
  getDetail: (slug) => api.get(`/products/${slug}`),
  search: (params) => {
    const queryString = new URLSearchParams(params).toString();
    return api.get(`/products/search?${queryString}`);
  },
  getCategories: () => api.get("/products/categories"),
};

