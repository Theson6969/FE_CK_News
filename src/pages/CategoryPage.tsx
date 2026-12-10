
import Header from "../components/Header";
import { Footer } from "../components/Footer";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import type { Article } from "../data/articles";
import "./CategoryPage.css";

import {
  RSS_FEEDS,
  CATEGORY_RSS_MAP,
  fetchRssFeed,
} from "../services/rssService";

const CATEGORY_LABELS: Record<string, string> = {
  "/chinh-tri": "Chính trị",
  "/the-gioi": "Thế giới",
  "/kinh-te": "Kinh tế",
  "/xa-hoi": "Xã hội",
  "/van-hoa": "Văn hoá",
  "/the-thao": "Thể thao",
  "/giao-duc": "Giáo dục",
  "/y-te": "Y tế",
  "/phap-luat": "Pháp luật",
  "/dia-phuong": "Địa phương",
  "/du-lich": "Du lịch",
  "/ho-so-quan-su": "Hồ sơ - Quân sự",
  "/khoa-hoc-cong-nghe": "Khoa học công nghệ",
};

const CategoryPage = () => {
  const location = useLocation();

  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

const rssKey = CATEGORY_RSS_MAP[location.pathname];

const rssUrl: string | undefined = rssKey
  ? RSS_FEEDS[rssKey]
  : undefined;

  const categoryName =
    CATEGORY_LABELS[location.pathname] || "Tin tức";

  useEffect(() => {
    let cancelled = false;

    const loadArticles = async () => {
      setLoading(true);
      setError("");

      if (!rssUrl) {
        setArticles([]);
        setError("Không tìm thấy RSS chuyên mục");
        setLoading(false);
        return;
      }

      try {
        const data = await fetchRssFeed(rssUrl, categoryName);

        if (!cancelled) {
          setArticles(data);

          if (data.length === 0) {
            setError("Chuyên mục hiện chưa có bài viết.");
          }
        }
      } catch (err) {
        console.error("Lỗi tải RSS:", err);

        if (!cancelled) {
          setError("Không thể tải dữ liệu tin tức. Vui lòng thử lại sau.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadArticles();

    return () => {
      cancelled = true;
    };
  }, [rssUrl, categoryName]);

  return (
    <div className="category-layout">
      <Header />

      <main className="category-main">
        <div className="category-container">
          <h1>{categoryName}</h1>

          {loading ? (
            <p>Đang tải tin tức...</p>
          ) : error ? (
            <p>{error}</p>
          ) : (
            <div className="article-list">
              {articles.map((article) => (
                    <a
                      key={article.id}
                      href={article.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="article-item"
                    >
                      {article.image && (
                        <img src={article.image} alt={article.title} />
                      )}

                      <div className="article-content">
                        <h3>{article.title}</h3>
                        <p>{article.summary}</p>
                      </div>
                    </a>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CategoryPage;
