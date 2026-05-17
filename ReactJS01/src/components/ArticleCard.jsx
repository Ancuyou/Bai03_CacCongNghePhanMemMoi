import { Link } from "react-router-dom";
import { resolveImageUrl } from "./utils/assets";

export default function ArticleCard({ article }) {
  const imageUrl = resolveImageUrl(article.thumbnail);
  return (
    <Link to={`/article/${article.slug}`} className="block group">
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-lg transition">
        <div className="aspect-[4/3] bg-gray-50 overflow-hidden">
          <img
            src={imageUrl}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(event) => {
              event.currentTarget.src = "/placeholder.svg";
            }}
          />
        </div>
        <div className="p-4 text-left">
          <h3 className="font-semibold text-gray-900 min-h-[48px] overflow-hidden">
            {article.title}
          </h3>
          <p className="text-sm text-gray-500 mt-2">Doc tiep</p>
        </div>
      </div>
    </Link>
  );
}

