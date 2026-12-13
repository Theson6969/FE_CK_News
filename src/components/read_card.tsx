import React from "react";
import { Link } from "react-router-dom";
import "./read_card.css";

export interface RelatedLink {
  label: string;
  href: string;
}

export interface ReadCardProps {
  category?: string;
  categoryHref?: string;
  relatedLinks?: RelatedLink[];
  title?: string;
  publishedAt?: string;
  summary?: string;
  content?: string | string[] | React.ReactNode;
  className?: string;
}

const DEFAULT_RELATED_LINKS: RelatedLink[] = [
  { label: "Thị trường - Giá cả", href: "/kinh-te/thi-truong-gia-ca" },
  { label: "Doanh nghiệp - Doanh nhân", href: "/kinh-te/doanh-nghiep" },
  { label: "Tài chính - Ngân hàng - Bất động sản", href: "/kinh-te/tai-chinh" },
  { label: "Kinh tế số", href: "/kinh-te/kinh-te-so" },
];

const DEFAULT_PARAGRAPHS = [
  "Sáng 10/12 tại Hà Nội, đại diện các cơ quan chuyên môn và hiệp hội ngành hàng đã phối hợp tổ chức diễn đàn giới thiệu tiềm năng, lợi thế và giải pháp nâng cao giá trị thương hiệu cho sản phẩm nông sản chủ lực.",
  "Đây là nội dung giữ chỗ (placeholder) dành cho phần nội dung bài viết. Khi tích hợp API, bạn chỉ cần truyền dữ liệu bài báo vào các props tương ứng như title, publishedAt, summary và content.",
];

export const ReadCard: React.FC<ReadCardProps> = ({
  category = "KINH TẾ",
  categoryHref = "/kinh-te",
  relatedLinks = DEFAULT_RELATED_LINKS,
  title = "Tiêu đề bài viết mẫu (Placeholder)",
  publishedAt = "10/12/2026 11:28",
  summary = "Đoạn tóm tắt ngắn (sapo) giới thiệu nội dung chính của bài viết sẽ được hiển thị tại đây.",
  content = DEFAULT_PARAGRAPHS,
  className = "",
}) => {
  const renderLink = (href: string, label: string, linkClass: string) => {
    const isExternal = /^https?:\/\//i.test(href);
    return isExternal ? (
      <a
        href={href}
        className={linkClass}
        target="_blank"
        rel="noopener noreferrer"
      >
        {label}
      </a>
    ) : (
      <Link to={href} className={linkClass}>
        {label}
      </Link>
    );
  };

  const renderContent = () => {
    if (Array.isArray(content)) {
      return content.map((paragraph, idx) => <p key={idx}>{paragraph}</p>);
    }
    if (typeof content === "string") {
      return content
        .split(/\n+/)
        .filter(Boolean)
        .map((paragraph, idx) => <p key={idx}>{paragraph}</p>);
    }
    return content;
  };

  return (
    <article className={`read-card ${className}`.trim()}>
      {/* 1. Space reserved for category & related links */}
      <div className="read-card-topbar">
        {category && renderLink(categoryHref, category, "read-card-category")}

        {relatedLinks.length > 0 && (
          <ul className="read-card-related" aria-label="Chuyên mục liên quan">
            {relatedLinks.map((item) => (
              <li key={item.href + item.label} className="read-card-related-item">
                {renderLink(item.href, item.label, "read-card-related-link")}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* 2. Space for article title */}
      <h1 className="read-card-title">{title}</h1>

      {/* 3. Space reserved for upload date-time */}
      <div className="read-card-meta">
        <time>{publishedAt}</time>
      </div>

      {/* 4. Space for actual news */}
      {summary && <p className="read-card-summary">{summary}</p>}
      <div className="read-card-body">{renderContent()}</div>
    </article>
  );
};

export default ReadCard;
