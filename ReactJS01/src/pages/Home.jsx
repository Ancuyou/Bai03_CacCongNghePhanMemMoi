import { useEffect, useState } from "react";
import { useAuth } from "../components/context/AuthContext";
import { productAPI } from "../services/productService";
import ProductCard from "../components/ProductCard";
import ArticleCard from "../components/ArticleCard";

export default function Home() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productAPI
      .getHomepage()
      .then((res) => setData(res.data))
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-8 text-center">Dang tai...</div>;
  if (!data) {
    return <div className="p-8 text-center text-red-500">Loi tai du lieu</div>;
  }

  return (
    <div className="space-y-12 pb-12">
      {user && (
        <div className="bg-gradient-to-r from-primary to-purple-600 text-white rounded-2xl p-6">
          <h2 className="text-2xl font-bold">Xin chao, {user.name}!</h2>
          <p className="opacity-90">
            Kham pha nhung uu dai dac biet danh cho ban
          </p>
        </div>
      )}

      {data.promotions?.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            San pham khuyen mai
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {data.promotions.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {data.articles?.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold mb-6">Bai viet moi</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="text-2xl font-bold mb-6">Moi nhat</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {data.newest?.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-6">Ban chay nhat</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {data.bestSellers?.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
