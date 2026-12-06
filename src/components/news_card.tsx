import React from "react";
import { Link } from "react-router-dom";
import "./news_card.css";

export type NewsCardVariant = "title-only" | "title-image" | "highlight";

export interface NewsCardProps {
  title: string;
  href?: string;
  variant?: NewsCardVariant;
  image?: string;
  imageAlt?: string;
  description?: string;
  category?: string;
  publishedAt?: string;
  badge?: string;
  className?: string;
}

export const NewsCard: React.FC<NewsCardProps> = ({
  title,
  href = "#",
  variant = "title-image",
  image,
  imageAlt,
  description,
  category,
  publishedAt,
  badge,
  className = "",
}) => {
  const showImage = variant !== "title-only" && Boolean(image);
  const showDescription = variant === "highlight" && Boolean(description);
  const isExternal = /^https?:\/\//i.test(href);

  const content = (
    <>
      {showImage && (
        <div className="news-card-media">
          <img
            src={image}
            alt={imageAlt || title}
            className="news-card-img"
            loading="lazy"
          />
          {variant === "highlight" && badge && (
            <span className="news-card-badge">{badge}</span>
          )}
        </div>
      )}

      <div className="news-card-body">
        {(category || publishedAt) && (
          <div className="news-card-meta">
            {category && <span className="news-card-category">{category}</span>}
            {category && publishedAt && <span aria-hidden="true">•</span>}
            {publishedAt && <time>{publishedAt}</time>}
          </div>
        )}

        <h3 className="news-card-title">{title}</h3>

        {showDescription && <p className="news-card-desc">{description}</p>}
      </div>
    </>
  );

  return (
    <article
      className={`news-card news-card--${variant} ${className}`.trim()}
    >
      {isExternal ? (
        <a
          href={href}
          className="news-card-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          {content}
        </a>
      ) : (
        <Link to={href} className="news-card-link">
          {content}
        </Link>
      )}
    </article>
  );
};

export default NewsCard;
