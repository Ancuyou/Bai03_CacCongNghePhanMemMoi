import { Link } from "react-router-dom";
import { resolveImageUrl } from "./utils/assets";

export default function ProductCard({ product }) {
  const displayPrice = product.min_sale_price || product.min_price;
  const originalPrice = product.min_sale_price ? product.min_price : null;
  const imageUrl = resolveImageUrl(product.images?.[0]);

  return (
    <Link to={`/product/${product.slug}`} className="block group">
      <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100">
        <div className="relative aspect-square overflow-hidden bg-gray-50">
          <img
            src={imageUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(event) => {
              event.currentTarget.src = "/placeholder.svg";
            }}
          />
          {product.is_promoted && (
            <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
              Khuyen mai
            </span>
          )}
          {Number(product.total_stock) <= 5 && Number(product.total_stock) > 0 && (
            <span className="absolute top-2 right-2 bg-orange-500 text-white text-xs px-2 py-1 rounded">
              Sap het
            </span>
          )}
        </div>

        <div className="p-4 text-left">
          <h3 className="font-medium text-gray-900 overflow-hidden min-h-[48px]">
            {product.name}
          </h3>

          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-lg font-bold text-primary">
              VND {Number(displayPrice || 0).toLocaleString("vi-VN")}
            </span>
            {originalPrice && (
              <span className="text-sm text-gray-400 line-through">
                VND {Number(originalPrice).toLocaleString("vi-VN")}
              </span>
            )}
          </div>

          <div className="mt-2 flex items-center gap-3 text-xs text-gray-500">
            <span>Con: {Number(product.total_stock) || 0}</span>
            <span>Da ban: {Number(product.total_sold) || 0}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
