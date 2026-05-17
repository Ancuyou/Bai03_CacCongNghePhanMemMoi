import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { productAPI } from "../services/productService";
import ImageSwiper from "../components/ImageSwiper";
import ProductCard from "../components/ProductCard";

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    productAPI
      .getDetail(slug)
      .then((res) => {
        setProduct(res.data.product);
        setSimilar(res.data.similar || []);
        if (res.data.product?.variants?.[0]) {
          setSelectedVariant(res.data.product.variants[0]);
        }
      })
      .catch(() => {
        setProduct(null);
      })
      .finally(() => setLoading(false));
  }, [slug]);

  useEffect(() => {
    if (selectedVariant && quantity > selectedVariant.stock) {
      setQuantity(Math.max(1, selectedVariant.stock));
    }
  }, [selectedVariant, quantity]);

  const allColors = useMemo(() => {
    if (!product?.variants) return [];
    return Array.from(
      new Set(product.variants.map((variant) => variant.color).filter(Boolean)),
    );
  }, [product]);

  const allSizes = useMemo(() => {
    if (!product?.variants) return [];
    return Array.from(
      new Set(product.variants.map((variant) => variant.size).filter(Boolean)),
    );
  }, [product]);

  if (loading) return <div className="p-8 text-center">Dang tai...</div>;
  if (!product) return <div className="p-8 text-center">San pham khong ton tai</div>;

  const displayPrice =
    selectedVariant?.sale_price || selectedVariant?.price || product.min_price;
  const originalPrice = selectedVariant?.sale_price ? selectedVariant.price : null;
  const maxStock = selectedVariant?.stock || 0;

  return (
    <div className="space-y-12">
      <div className="grid md:grid-cols-2 gap-8">
        <ImageSwiper images={product.images} />

        <div className="space-y-6 text-left">
          <div>
            <span className="text-sm text-gray-500">
              {product.category_name || "Khong ro danh muc"}
            </span>
            <h1 className="text-3xl font-bold mt-2 text-gray-900">
              {product.name}
            </h1>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-primary">
              VND {Number(displayPrice || 0).toLocaleString("vi-VN")}
            </span>
            {originalPrice && (
              <span className="text-xl text-gray-400 line-through">
                VND {Number(originalPrice).toLocaleString("vi-VN")}
              </span>
            )}
          </div>

          <div className="flex gap-4 text-sm">
            <span
              className={
                maxStock > 0 ? "text-green-600" : "text-red-600"
              }
            >
              {maxStock > 0
                ? `Con ${maxStock} san pham`
                : "Het hang"}
            </span>
            <span className="text-gray-500">
              Da ban: {selectedVariant?.sold || product.total_sold || 0}
            </span>
          </div>

          {allColors.length > 0 && (
            <div className="space-y-3">
              <label className="block text-sm font-medium">Mau sac</label>
              <div className="flex flex-wrap gap-2">
                {allColors.map((color) => (
                  <button
                    key={color}
                    onClick={() => {
                      const next = product.variants.find(
                        (variant) =>
                          variant.color === color &&
                          (!selectedVariant?.size ||
                            variant.size === selectedVariant.size),
                      );
                      if (next) setSelectedVariant(next);
                    }}
                    className={`px-4 py-2 rounded-lg border-2 transition ${
                      selectedVariant?.color === color
                        ? "border-primary bg-primary/10"
                        : "border-gray-200 hover:border-primary"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {allSizes.length > 0 && (
            <div className="space-y-3">
              <label className="block text-sm font-medium">Dung luong</label>
              <div className="flex flex-wrap gap-2">
                {allSizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => {
                      const next = product.variants.find(
                        (variant) =>
                          variant.size === size &&
                          (!selectedVariant?.color ||
                            variant.color === selectedVariant.color),
                      );
                      if (next) setSelectedVariant(next);
                    }}
                    className={`px-4 py-2 rounded-lg border-2 transition ${
                      selectedVariant?.size === size
                        ? "border-primary bg-primary/10"
                        : "border-gray-200 hover:border-primary"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-2">So luong</label>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                className="w-10 h-10 border rounded-lg hover:bg-gray-50 transition"
              >
                -
              </button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity((value) => value + 1)}
                disabled={quantity >= maxStock}
                className="w-10 h-10 border rounded-lg hover:bg-gray-50 transition disabled:opacity-50"
              >
                +
              </button>
            </div>
          </div>

          <button
            className="w-full bg-primary text-white py-4 rounded-xl font-semibold hover:bg-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!selectedVariant || maxStock === 0}
            type="button"
          >
            {maxStock > 0 ? "Them vao gio" : "Het hang"}
          </button>
        </div>
      </div>

      {product.description && (
        <section className="max-w-none">
          <h3 className="text-xl font-bold mb-4">Mo ta san pham</h3>
          <div className="text-gray-700 whitespace-pre-line">
            {product.description}
          </div>
        </section>
      )}

      {similar.length > 0 && (
        <section>
          <h3 className="text-xl font-bold mb-6">San pham tuong tu</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {similar.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

