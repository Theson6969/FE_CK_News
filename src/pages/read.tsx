import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Header from "../components/Header";
import ReadCard, { type ReadCardProps } from "../components/read_card";
import { Footer } from "../components/Footer";
import { ARTICLES, formatArticleDate, type Article } from "../data/articles";
import { fetchArticleContent, fetchSearchPoolArticles } from "../services/rssService";

function findArticle(list: Article[], id?: string): Article | undefined {
  if (!id) return list[0];
  const decoded = decodeURIComponent(id);
  return list.find((item) => item.id === decoded || item.slug === decoded);
}

function mapArticleToReadProps(
  article: Article,
  fullParagraphs?: string[]
): ReadCardProps {
  return {
    category: article.category,
    title: article.title,
    publishedAt: formatArticleDate(article.publishedAt),
    summary: article.summary,
    content:
      fullParagraphs && fullParagraphs.length > 0
        ? fullParagraphs
        : article.content,
  };
}

export const Read: React.FC<ReadCardProps> = (props) => {
  const { id } = useParams<{ id?: string }>();
  const [fetchedArticle, setFetchedArticle] = useState<Article | null>(null);
  const [fullParagraphs, setFullParagraphs] = useState<string[] | undefined>(
    undefined
  );

  useEffect(() => {
    let cancelled = false;

    async function loadArticle() {
      try {
        const articles = await fetchSearchPoolArticles();
        if (cancelled) return;

        const matched = findArticle(articles, id);
        if (matched) {
          setFetchedArticle(matched);
          setFullParagraphs(undefined);

          if (matched.link) {
            try {
              const paragraphs = await fetchArticleContent(matched.link);
              if (!cancelled && paragraphs.length > 0) {
                setFullParagraphs(paragraphs);
              }
            } catch {
              // Keep RSS summary/content fallback if full article fetch fails
            }
          }
        }
      } catch {
        // Fallback to local ARTICLES handled during render
      }
    }

    loadArticle();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const fallbackArticle = findArticle(ARTICLES, id);
  const activeArticle = fetchedArticle ?? fallbackArticle;
  const cardProps: ReadCardProps = activeArticle
    ? { ...mapArticleToReadProps(activeArticle, fullParagraphs), ...props }
    : props;

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", background: "#fff" }}>
      <Header />
      <main style={{ flex: 1 }}>
        <ReadCard {...cardProps} />
      </main>
      <Footer />
    </div>
  );
};

export default Read;
