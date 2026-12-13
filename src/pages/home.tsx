import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import NewsCard from "../components/news_card";
import { Footer } from "../components/Footer";
import heroImg from "../assets/hero.png";

interface ArticlePreview {
  id: number;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
}

const FALLBACK_ARTICLE: ArticlePreview = {
  id: 1,
  title: "Thúc đẩy phát triển kinh tế số và chuyển đổi xanh bền vững",
  description:
    "Bài viết mẫu dùng để kiểm thử luồng điều hướng từ trang chủ sang trang đọc bài viết.",
  category: "Kinh tế",
  publishedAt: "13/12/2026",
};

export const Home: React.FC = () => {
  const [article, setArticle] = useState<ArticlePreview | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    fetch("https://dummyjson.com/posts/1", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data: { id?: number; title?: string; body?: string; tags?: string[] }) => {
        setArticle({
          id: data.id ?? 1,
          title: data.title || FALLBACK_ARTICLE.title,
          description: data.body || FALLBACK_ARTICLE.description,
          category: data.tags?.[0]?.toUpperCase() || FALLBACK_ARTICLE.category,
          publishedAt: FALLBACK_ARTICLE.publishedAt,
        });
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setArticle(FALLBACK_ARTICLE);
        }
      })
      .finally(() => {
        setLoading(false);
      });

    return () => controller.abort();
  }, []);

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", background: "#fff" }}>
      <Header />
      <main
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "40px 20px",
        }}
      >
        <div style={{ width: "100%", maxWidth: "460px" }}>
          {loading && !article ? (
            <p style={{ textAlign: "center", color: "#666" }}>Đang tải bài viết...</p>
          ) : (
            article && (
              <NewsCard
                variant="highlight"
                badge="Tin mới"
                image={heroImg}
                category={article.category}
                publishedAt={article.publishedAt}
                title={article.title}
                description={article.description}
                href={`/read/${article.id}`}
              />
            )
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
