import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { productAPI } from "../services/productService";
import ProductCard from "../components/ProductCard";

const defaultFilters = {
  q: "",
  category: "",
  minPrice: "",
  maxPrice: "",
  sort: "newest",
  page: 1,
};

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState(defaultFilters);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const nextFilters = {
      q: searchParams.get("q") || "",
      category: searchParams.get("category") || "",
      minPrice: searchParams.get("minPrice") || "",
      maxPrice: searchParams.get("maxPrice") || "",
      sort: searchParams.get("sort") || "newest",
      page: Number(searchParams.get("page") || 1),
    };
    setFilters(nextFilters);
  }, [searchParams]);

  useEffect(() => {
    productAPI
      .getCategories()
      .then((res) => setCategories(res.data || []))
      .catch(() => setCategories([]));
  }, []);

  const appliedFilters = useMemo(() => {
    const payload = {
      ...filters,
      page: filters.page || 1,
    };
    Object.keys(payload).forEach((key) => {
      if (payload[key] === "" || payload[key] === undefined) {
        delete payload[key];
      }
    });
    return payload;
  }, [filters]);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      productAPI
        .search(appliedFilters)
        .then((res) => {
          setProducts(res.data.products || []);
          setPagination(res.data.pagination || {});
        })
        .catch(() => {
          setProducts([]);
          setPagination({});
        })
        .finally(() => setLoading(false));
    }, 250);

    return () => clearTimeout(timer);
  }, [appliedFilters]);

  const updateFilters = (key, value) => {
    const next = { ...filters, [key]: value, page: 1 };
    setFilters(next);
    const urlParams = new URLSearchParams();
    Object.entries(next).forEach(([k, v]) => {
      if (v !== "" && v !== undefined && v !== null) {
        urlParams.set(k, String(v));
      }
    });
    setSearchParams(urlParams);
  };

  const handlePageChange = (page) => {
    const next = { ...filters, page };
    setFilters(next);
    const urlParams = new URLSearchParams();
    Object.entries(next).forEach(([k, v]) => {
      if (v !== "" && v !== undefined && v !== null) {
        urlParams.set(k, String(v));
      }
    });
    setSearchParams(urlParams);
  };

  return (
    <div className="flex gap-6">
      <aside className="w-72 space-y-6 flex-shrink-0 text-left">
        <div>
          <label className="block text-sm font-medium mb-2">Tu khoa</label>
          <input
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/30"
            placeholder="Tim san pham..."
            value={filters.q}
            onChange={(event) => updateFilters("q", event.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Danh muc</label>
          <select
            className="w-full border rounded-lg px-3 py-2"
            value={filters.category}
            onChange={(event) => updateFilters("category", event.target.value)}
          >
            <option value="">Tat ca</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Gia tu</label>
          <input
            className="w-full border rounded-lg px-3 py-2"
            placeholder="Min"
            value={filters.minPrice}
            onChange={(event) => updateFilters("minPrice", event.target.value)}
            type="number"
            min="0"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Gia den</label>
          <input
            className="w-full border rounded-lg px-3 py-2"
            placeholder="Max"
            value={filters.maxPrice}
            onChange={(event) => updateFilters("maxPrice", event.target.value)}
            type="number"
            min="0"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Sap xep</label>
          <select
            className="w-full border rounded-lg px-3 py-2"
            value={filters.sort}
            onChange={(event) => updateFilters("sort", event.target.value)}
          >
            <option value="newest">Moi nhat</option>
            <option value="price_asc">Gia tang dan</option>
            <option value="price_desc">Gia giam dan</option>
            <option value="sold">Ban chay</option>
            <option value="name_asc">Ten A-Z</option>
          </select>
        </div>
      </aside>

      <main className="flex-1">
        <div className="mb-4 text-gray-500 text-left">
          Tim thay {pagination.total || 0} san pham
        </div>

        {loading ? (
          <div className="text-center py-12 text-gray-500">Dang tai...</div>
        ) : products.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            Khong tim thay san pham phu hop
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {pagination.totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                <button
                  onClick={() => handlePageChange(filters.page - 1)}
                  disabled={filters.page === 1}
                  className="px-4 py-2 border rounded disabled:opacity-50"
                >
                  Truoc
                </button>
                {Array.from({ length: pagination.totalPages })
                  .slice(0, 5)
                  .map((_, index) => {
                    const pageNum = index + 1;
                    return (
                      <button
                        key={pageNum}
                        onClick={() => handlePageChange(pageNum)}
                        className={`w-10 h-10 rounded ${
                          filters.page === pageNum
                            ? "bg-primary text-white"
                            : "border hover:bg-gray-50"
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                <button
                  onClick={() => handlePageChange(filters.page + 1)}
                  disabled={filters.page === pagination.totalPages}
                  className="px-4 py-2 border rounded disabled:opacity-50"
                >
                  Sau
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
