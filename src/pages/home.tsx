import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Banner from "../components/Banner";
import NewsCard from "../components/news_card";
import { Footer } from "../components/Footer";
import {
  ARTICLES,
  HOME_BANNERS,
  formatArticleDate,
  getArticleHref,
  type Article,
} from "../data/articles";
import { RSS_FEEDS, fetchRssFeed } from "../services/rssService";
import "./home.css";

interface HomeFeedState {
  homeItems: Article[];
  partyItems: Article[];
  economyItems: Article[];
  societyItems: Article[];
  techItems: Article[];
}

// Tạo dữ liệu dự phòng ban đầu từ danh sách bài viết mẫu
function getFallbackHomeFeeds(): HomeFeedState {
  return {
    homeItems: [
      ARTICLES.find((a) => a.homeSlot === "hero-main") ?? ARTICLES[0],
      ...ARTICLES.filter((a) => a.homeSlot === "hero-left"),
      ...ARTICLES.slice(0, 2),
    ],
    partyItems: ARTICLES.filter((a) => a.homeSlot === "party-build"),
    economyItems: ARTICLES.filter((a) => a.category === "Kinh tế").slice(0, 3),
    societyItems: ARTICLES.filter((a) =>
      ["Xã hội", "Du lịch", "Văn hoá"].includes(a.category)
    ).slice(0, 3),
    techItems: ARTICLES.filter((a) =>
      ["Khoa học công nghệ", "Giáo dục", "Thể thao"].includes(a.category)
    ).slice(0, 3),
  };
}

// Icon biểu tượng cho chuyên mục Xây dựng Đảng
const PartyEmblemIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="#ffd84d" aria-hidden="true">
    <path d="M12 2.5 14.6 8l6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 8.8l6-.8L12 2.5Z" />
  </svg>
);

// Component trang chủ kết nối Header, Banner, các biến thể NewsCard, RSS baotintuc.vn và Footer
export const Home: React.FC = () => {
  const [feeds, setFeeds] = useState<HomeFeedState>(() => getFallbackHomeFeeds());
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let cancelled = false;

    // Tải song song các kênh RSS của trang chủ từ baotintuc.vn qua proxy
    async function loadHomeRss() {
      const [homeRes, partyRes, ecoRes, socRes, techRes] = await Promise.allSettled([
        fetchRssFeed(RSS_FEEDS.home, "Tin tức"),
        fetchRssFeed(RSS_FEEDS.xayDungDang, "Xây dựng Đảng"),
        fetchRssFeed(RSS_FEEDS.kinhTe, "Kinh tế"),
        fetchRssFeed(RSS_FEEDS.xaHoi, "Xã hội"),
        fetchRssFeed(RSS_FEEDS.khoaHocCongNghe, "Khoa học công nghệ"),
      ]);

      if (cancelled) return;

      setFeeds((prev) => ({
        homeItems:
          homeRes.status === "fulfilled" && homeRes.value.length > 0
            ? homeRes.value
            : prev.homeItems,
        partyItems:
          partyRes.status === "fulfilled" && partyRes.value.length > 0
            ? partyRes.value
            : prev.partyItems,
        economyItems:
          ecoRes.status === "fulfilled" && ecoRes.value.length > 0
            ? ecoRes.value.slice(0, 3)
            : prev.economyItems,
        societyItems:
          socRes.status === "fulfilled" && socRes.value.length > 0
            ? socRes.value.slice(0, 3)
            : prev.societyItems,
        techItems:
          techRes.status === "fulfilled" && techRes.value.length > 0
            ? techRes.value.slice(0, 3)
            : prev.techItems,
      }));
      setIsLoading(false);
    }

    loadHomeRss();
    return () => {
      cancelled = true;
    };
  }, []);

  const mainArticle = feeds.homeItems[0];
  const leftArticles = feeds.homeItems.slice(1, 5);
  const centerSubArticles = feeds.homeItems.slice(5, 7);
  const partyBuildArticles = feeds.partyItems.slice(0, 2);

  return (
    <div className="home-layout">
      <Header />

      <main className="home-main">
        <div className="home-container">
          {isLoading && (
            <div className="text-xs text-gray-500 mb-2">
              Đang cập nhật tin mới nhất từ RSS Báo Tin tức...
            </div>
          )}

          {/* Khu vực tin nổi bật 3 cột */}
          <section className="home-hero-grid" aria-label="Tin nổi bật">
            <div className="home-left-list">
              {leftArticles.map((article) => (
                <NewsCard
                  key={article.id}
                  variant="title-only"
                  title={article.title}
                  href={getArticleHref(article)}
                  className="home-left-card"
                />
              ))}
            </div>

            <div className="home-center-col">
              {mainArticle && (
                <NewsCard
                  variant="highlight"
                  title={mainArticle.title}
                  href={getArticleHref(mainArticle)}
                  image={mainArticle.image}
                  description={mainArticle.summary}
                  badge={mainArticle.category}
                  className="home-main-card"
                />
              )}

              <div className="home-center-subgrid">
                {centerSubArticles.map((article) => (
                  <NewsCard
                    key={article.id}
                    variant="title-image"
                    title={article.title}
                    href={getArticleHref(article)}
                    image={article.image}
                    category={article.category}
                    publishedAt={formatArticleDate(article.publishedAt)}
                  />
                ))}
              </div>
            </div>

            <aside className="home-right-col" aria-label="Xây dựng Đảng">
              <div className="home-section-header">
                <span className="home-section-ribbon">
                  <PartyEmblemIcon />
                  XÂY DỰNG ĐẢNG
                </span>
              </div>

              <div className="home-right-list">
                {partyBuildArticles.map((article) => (
                  <NewsCard
                    key={article.id}
                    variant="title-image"
                    title={article.title}
                    href={getArticleHref(article)}
                    image={article.image}
                    className="home-right-card"
                  />
                ))}
              </div>
            </aside>
          </section>

          {/* Banner truyền thông */}
          <section className="home-banner-section" aria-label="Banner chuyên đề">
            <Banner images={HOME_BANNERS} />
          </section>

          {/* Các khối tin theo chuyên mục */}
          <section className="home-categories-grid" aria-label="Tin theo chuyên mục">
            {[
              { title: "KINH TẾ", items: feeds.economyItems },
              { title: "XÃ HỘI", items: feeds.societyItems },
              { title: "KHOA HỌC CÔNG NGHỆ", items: feeds.techItems },
            ].map((group) => {
              const [lead, ...rest] = group.items;
              return (
                <div key={group.title} className="home-category-block">
                  <div className="home-section-header">
                    <span className="home-section-ribbon">{group.title}</span>
                  </div>

                  {lead && (
                    <NewsCard
                      variant="highlight"
                      title={lead.title}
                      href={getArticleHref(lead)}
                      image={lead.image}
                      description={lead.summary}
                      publishedAt={formatArticleDate(lead.publishedAt)}
                    />
                  )}

                  <div className="home-category-sublist">
                    {rest.map((item) => (
                      <NewsCard
                        key={item.id}
                        variant="title-only"
                        title={item.title}
                        href={getArticleHref(item)}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
