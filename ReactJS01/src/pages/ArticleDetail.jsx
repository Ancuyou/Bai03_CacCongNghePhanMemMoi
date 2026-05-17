import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../components/utils/api";
import { resolveImageUrl } from "../components/utils/assets";

export default function ArticleDetail() {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .get(`/articles/${slug}`)
      .then((res) => setArticle(res.data))
      .catch(() => setArticle(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="p-8 text-center">Dang tai...</div>;
  if (!article) return <div className="p-8 text-center">Bai viet khong ton tai</div>;

  return (
    <div className="max-w-3xl mx-auto space-y-6 text-left">
      <h1 className="text-3xl font-bold text-gray-900">{article.title}</h1>
      {article.thumbnail && (
        <img
          src={resolveImageUrl(article.thumbnail)}
          alt={article.title}
          className="w-full rounded-2xl object-cover"
          onError={(event) => {
            event.currentTarget.src = "/placeholder.svg";
          }}
        />
      )}
      <div className="text-gray-700 whitespace-pre-line">
        {article.content}
      </div>
    </div>
  );
}

