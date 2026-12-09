import React, { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Header from "../components/Header";
import { Footer } from "../components/Footer";
import { ARTICLES, formatArticleDate, getArticleHref, type Article } from "../data/articles";
import { fetchSearchPoolArticles } from "../services/rssService";
import "./search.css";

type SearchBy = "all" | "title" | "content" | "author";
type TimeFilter = "all" | "yesterday" | "last_week" | "last_month" | "last_year";
type SortBy = "relevance" | "date";

const VALID_BY: SearchBy[] = ["all", "title", "content", "author"];
const VALID_TIME: TimeFilter[] = ["all", "yesterday", "last_week", "last_month", "last_year"];
const VALID_SORT: SortBy[] = ["relevance", "date"];

// Chuẩn hóa tham số phạm vi tìm kiếm từ URL
function normalizeBy(val: string | null): SearchBy {
  if (val && VALID_BY.includes(val as SearchBy)) return val as SearchBy;
  return "all";
}

// Chuẩn hóa tham số bộ lọc thời gian từ URL
function normalizeTime(val: string | null): TimeFilter {
  if (val && VALID_TIME.includes(val as TimeFilter)) return val as TimeFilter;
  return "all";
}

// Chuẩn hóa tham số kiểu sắp xếp từ URL
function normalizeSort(val: string | null): SortBy {
  if (val === "Theo ngày") return "date";
  if (val && VALID_SORT.includes(val as SortBy)) return val as SortBy;
  return "relevance";
}

// Loại bỏ dấu tiếng Việt và chuyển sang chữ thường để hỗ trợ tìm không dấu
function stripDiacritics(str: string): string {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();
}

// Kiểm tra chuỗi có chứa ký tự tiếng Việt có dấu hay không
function hasDiacritics(str: string): boolean {
  return /[\u0300-\u036fđĐ]/.test(str.normalize("NFD"));
}

// Kiểm tra văn bản có chứa từ khóa tìm kiếm hay không
function matchesQuery(text: string, query: string): boolean {
  const q = query.trim();
  if (!q) return false;
  if (hasDiacritics(q)) {
    return text.toLowerCase().includes(q.toLowerCase());
  }
  return stripDiacritics(text).includes(stripDiacritics(q));
}

// Đếm số lần xuất hiện của từ khóa trong văn bản để tính điểm liên quan
function countOccurrences(text: string, query: string): number {
  const q = query.trim();
  if (!q) return 0;
  const source = hasDiacritics(q) ? text.toLowerCase() : stripDiacritics(text);
  const needle = hasDiacritics(q) ? q.toLowerCase() : stripDiacritics(q);
  if (!needle) return 0;

  let count = 0;
  let idx = 0;
  while ((idx = source.indexOf(needle, idx)) !== -1) {
    count += 1;
    idx += needle.length;
  }
  return count;
}

// Lọc bài báo theo khoảng thời gian đã chọn
function matchesTimeFilter(publishedAt: string, timeFilter: TimeFilter, now: Date): boolean {
  if (timeFilter === "all") return true;
  const pubTime = new Date(publishedAt).getTime();
  const nowMs = now.getTime();
  const dayMs = 24 * 60 * 60 * 1000;

  if (timeFilter === "yesterday") {
    const startOfYesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1).getTime();
    return pubTime >= startOfYesterday;
  }
  if (timeFilter === "last_week") {
    return pubTime >= nowMs - 7 * dayMs;
  }
  if (timeFilter === "last_month") {
    return pubTime >= nowMs - 30 * dayMs;
  }
  if (timeFilter === "last_year") {
    return pubTime >= nowMs - 365 * dayMs;
  }
  return true;
}

// Kiểm tra bài báo có khớp từ khóa theo phạm vi (tiêu đề, nội dung, tác giả hoặc tất cả)
function matchesSearchScope(article: Article, query: string, scope: SearchBy): boolean {
  if (scope === "title") return matchesQuery(article.title, query);
  if (scope === "content") return matchesQuery(article.summary, query) || matchesQuery(article.content, query);
  if (scope === "author") return matchesQuery(article.author, query);
  return (
    matchesQuery(article.title, query) ||
    matchesQuery(article.summary, query) ||
    matchesQuery(article.content, query) ||
    matchesQuery(article.author, query)
  );
}

// Tính điểm mức độ liên quan của bài báo với từ khóa
function computeRelevanceScore(article: Article, query: string, scope: SearchBy): number {
  const titleHits = countOccurrences(article.title, query);
  const summaryHits = countOccurrences(article.summary, query);
  const contentHits = countOccurrences(article.content, query);
  const authorHits = countOccurrences(article.author, query);

  if (scope === "title") return titleHits * 10;
  if (scope === "content") return summaryHits * 5 + contentHits * 3;
  if (scope === "author") return authorHits * 10;
  return titleHits * 10 + authorHits * 6 + summaryHits * 5 + contentHits * 3;
}

// Icon kính lúp hiển thị trên nút Tìm kiếm
const SearchMagnifierIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);

// Icon mũi tên xuống cho các ô chọn dropdown
const ChevronDownIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

// Hiển thị thẻ liên kết ngoài (RSS) hoặc liên kết nội bộ trong Router
const ArticleLink = ({
  article,
  className,
  children,
}: {
  article: Article;
  className?: string;
  children: ReactNode;
}) => {
  const href = getArticleHref(article);
  if (/^https?:\/\//i.test(href)) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link to={href} className={className}>
      {children}
    </Link>
  );
};

// Component trang tìm kiếm và hiển thị danh sách bài báo kết quả
export const Search: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const urlQuery = searchParams.get("q") ?? "";
  const searchBy = normalizeBy(searchParams.get("by"));
  const timeFilter = normalizeTime(searchParams.get("time"));
  const sortBy = normalizeSort(searchParams.get("sort"));

  const [prevUrlQuery, setPrevUrlQuery] = useState<string>(urlQuery);
  const [inputKeyword, setInputKeyword] = useState<string>(urlQuery);
  const [articlesPool, setArticlesPool] = useState<Article[]>(ARTICLES);
  const [isLoadingRss, setIsLoadingRss] = useState<boolean>(true);
  const [now] = useState<Date>(() => new Date());

  if (urlQuery !== prevUrlQuery) {
    setPrevUrlQuery(urlQuery);
    setInputKeyword(urlQuery);
  }

  useEffect(() => {
    let cancelled = false;

    // Tải danh sách bài báo từ các kênh RSS để phục vụ tìm kiếm
    async function loadSearchPool() {
      try {
        const items = await fetchSearchPoolArticles();
        if (!cancelled) {
          setArticlesPool(items);
        }
      } finally {
        if (!cancelled) {
          setIsLoadingRss(false);
        }
      }
    }

    loadSearchPool();
    return () => {
      cancelled = true;
    };
  }, []);

  // Cập nhật các tham số tìm kiếm và bộ lọc lên URL
  const updateParams = (updates: { q?: string; by?: SearchBy; time?: TimeFilter; sort?: SortBy }) => {
    const next = new URLSearchParams();
    const qVal = (updates.q ?? inputKeyword).trim();
    const byVal = updates.by ?? searchBy;
    const timeVal = updates.time ?? timeFilter;
    const sortVal = updates.sort ?? sortBy;

    if (qVal) next.set("q", qVal);
    if (byVal !== "all") next.set("by", byVal);
    if (timeVal !== "all") next.set("time", timeVal);
    if (sortVal !== "relevance") next.set("sort", sortVal);

    setSearchParams(next);
  };

  // Xử lý khi người dùng nhấn Enter hoặc nút Tìm kiếm
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    updateParams({ q: inputKeyword });
  };

  const results = useMemo(() => {
    const trimmed = urlQuery.trim();
    if (!trimmed) return [];

    const matched = articlesPool.filter(
      (article) =>
        matchesSearchScope(article, trimmed, searchBy) &&
        matchesTimeFilter(article.publishedAt, timeFilter, now)
    );

    return [...matched].sort((a, b) => {
      if (sortBy === "date") {
        return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
      }
      const scoreDiff =
        computeRelevanceScore(b, trimmed, searchBy) -
        computeRelevanceScore(a, trimmed, searchBy);
      if (scoreDiff !== 0) return scoreDiff;
      return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
    });
  }, [articlesPool, urlQuery, searchBy, timeFilter, sortBy, now]);

  const mostReadArticles = useMemo(
    () => [...articlesPool].sort((a, b) => b.views - a.views).slice(0, 5),
    [articlesPool]
  );

  return (
    <div className="search-layout">
      <Header />

      <main className="search-page">
        <div className="search-container">
          <h1 className="search-heading">TÌM KIẾM</h1>

          <section className="search-box" aria-label="Bộ lọc tìm kiếm">
            <form className="search-bar-form" onSubmit={handleSubmit}>
              <input
                type="text"
                className="search-bar-input"
                placeholder="Nhập từ khóa cần tìm"
                aria-label="Nhập từ khóa cần tìm"
                value={inputKeyword}
                onChange={(e) => setInputKeyword(e.target.value)}
              />

              <div className="search-bar-select-wrap">
                <select
                  className="search-bar-select"
                  aria-label="Phạm vi tìm kiếm"
                  value={searchBy}
                  onChange={(e) => updateParams({ by: e.target.value as SearchBy })}
                >
                  <option value="all">Tất cả</option>
                  <option value="title">Theo tiêu đề</option>
                  <option value="content">Theo nội dung</option>
                  <option value="author">Theo tác giả</option>
                </select>
                <span className="search-select-chevron">
                  <ChevronDownIcon />
                </span>
              </div>

              <button type="submit" className="search-bar-submit">
                <SearchMagnifierIcon />
                <span>Tìm kiếm</span>
              </button>
            </form>

            <div className="search-filters">
              <div className="search-filter-group">
                <label htmlFor="search-time-filter" className="search-filter-label">
                  Thời gian:
                </label>
                <div className="search-filter-select-wrap">
                  <select
                    id="search-time-filter"
                    className="search-filter-select"
                    value={timeFilter}
                    onChange={(e) => updateParams({ time: e.target.value as TimeFilter })}
                  >
                    <option value="all">Tất cả</option>
                    <option value="yesterday">Hôm qua</option>
                    <option value="last_week">Tuần trước</option>
                    <option value="last_month">Tháng trước</option>
                    <option value="last_year">Năm trước</option>
                  </select>
                  <span className="search-select-chevron">
                    <ChevronDownIcon />
                  </span>
                </div>
              </div>

              <div className="search-filter-group">
                <label htmlFor="search-sort-filter" className="search-filter-label">
                  Sắp xếp:
                </label>
                <div className="search-filter-select-wrap">
                  <select
                    id="search-sort-filter"
                    className="search-filter-select"
                    value={sortBy}
                    onChange={(e) => updateParams({ sort: e.target.value as SortBy })}
                  >
                    <option value="relevance">Theo mức liên quan</option>
                    <option value="date">Theo ngày</option>
                  </select>
                  <span className="search-select-chevron">
                    <ChevronDownIcon />
                  </span>
                </div>
              </div>
            </div>

            <div className="search-result-summary">
              {isLoadingRss ? (
                <span>Đang tải dữ liệu RSS mới nhất...</span>
              ) : (
                <>
                  Tìm thấy <span className="search-result-number">{results.length}</span> kết quả
                </>
              )}
            </div>
          </section>

          {results.length > 0 && (
            <section className="search-content-grid" aria-label="Danh sách kết quả tìm kiếm">
              <div className="search-results-list">
                {results.map((article) => (
                  <article key={article.id} className="search-article-item">
                    <ArticleLink article={article} className="search-article-thumb-link">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="search-article-thumb"
                        loading="lazy"
                      />
                    </ArticleLink>

                    <div className="search-article-body">
                      <h2 className="search-article-title">
                        <ArticleLink article={article}>{article.title}</ArticleLink>
                      </h2>

                      <div className="search-article-meta">
                        <time dateTime={article.publishedAt}>
                          {formatArticleDate(article.publishedAt)}
                        </time>
                        <span aria-hidden="true">•</span>
                        <span className="search-article-author">Tác giả: {article.author}</span>
                      </div>

                      <p className="search-article-summary">{article.summary}</p>
                    </div>
                  </article>
                ))}
              </div>

              <aside className="search-sidebar" aria-label="Tin đọc nhiều">
                <div className="search-sidebar-header">
                  <span className="search-sidebar-badge">TIN ĐỌC NHIỀU</span>
                </div>

                <ul className="search-most-read-list">
                  {mostReadArticles.map((item, idx) => (
                    <li key={item.id} className="search-most-read-item">
                      <span className="search-most-read-rank">{idx + 1}</span>
                      <ArticleLink article={item} className="search-most-read-link">
                        {item.title}
                      </ArticleLink>
                    </li>
                  ))}
                </ul>
              </aside>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Search;
