import React from "react";
import Header from "../components/Header";
import Banner from "../components/Banner";
import NewsCard from "../components/news_card";
import { Footer } from "../components/Footer";
import { ARTICLES, HOME_BANNERS, formatArticleDate } from "../data/articles";
import "./home.css";

// Icon biểu tượng búa liềm cho chuyên mục Xây dựng Đảng
const PartyEmblemIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="#ffd84d" aria-hidden="true">
    <path d="M12 2.5 14.6 8l6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 8.8l6-.8L12 2.5Z" />
  </svg>
);

// Component trang chủ kết nối Header, Banner, các biến thể NewsCard và Footer
export const Home: React.FC = () => {
  const leftArticles = ARTICLES.filter((a) => a.homeSlot === "hero-left");
  const mainArticle = ARTICLES.find((a) => a.homeSlot === "hero-main") ?? ARTICLES[0];
  const partyBuildArticles = ARTICLES.filter((a) => a.homeSlot === "party-build");

  const centerSubArticles = ARTICLES.slice(0, 2);
  const economyArticles = ARTICLES.filter((a) => a.category === "Kinh tế").slice(0, 3);
  const societyArticles = ARTICLES.filter((a) =>
    ["Xã hội", "Du lịch", "Văn hoá"].includes(a.category)
  ).slice(0, 3);
  const techEduArticles = ARTICLES.filter((a) =>
    ["Khoa học công nghệ", "Giáo dục", "Thể thao"].includes(a.category)
  ).slice(0, 3);

  return (
    <div className="home-layout">
      <Header />

      <main className="home-main">
        <div className="home-container">
          {/* Khu vực tin nổi bật 3 cột */}
          <section className="home-hero-grid" aria-label="Tin nổi bật">
            <div className="home-left-list">
              {leftArticles.map((article) => (
                <NewsCard
                  key={article.id}
                  variant="title-only"
                  title={article.title}
                  href={`/bai-viet/${article.slug}`}
                  className="home-left-card"
                />
              ))}
            </div>

            <div className="home-center-col">
              <NewsCard
                variant="highlight"
                title={mainArticle.title}
                href={`/bai-viet/${mainArticle.slug}`}
                image={mainArticle.image}
                description={mainArticle.summary}
                badge={mainArticle.hasPhotoIcon ? "Ảnh" : undefined}
                className="home-main-card"
              />

              <div className="home-center-subgrid">
                {centerSubArticles.map((article) => (
                  <NewsCard
                    key={article.id}
                    variant="title-image"
                    title={article.title}
                    href={`/bai-viet/${article.slug}`}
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
                    href={`/bai-viet/${article.slug}`}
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
              { title: "KINH TẾ", items: economyArticles },
              { title: "XÃ HỘI - VĂN HÓA", items: societyArticles },
              { title: "GIÁO DỤC - KH&CN", items: techEduArticles },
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
                      href={`/bai-viet/${lead.slug}`}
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
                        href={`/bai-viet/${item.slug}`}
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
