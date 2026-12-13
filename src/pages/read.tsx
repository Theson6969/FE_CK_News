import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Header from "../components/Header";
import ReadCard, { type ReadCardProps } from "../components/read_card";
import { Footer } from "../components/Footer";

export const Read: React.FC<ReadCardProps> = (props) => {
  const { id } = useParams<{ id?: string }>();
  const [fetchedArticle, setFetchedArticle] = useState<ReadCardProps | null>(null);

  useEffect(() => {
    if (!id) return;

    const controller = new AbortController();

    fetch(`https://dummyjson.com/posts/${encodeURIComponent(id)}`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data: { title?: string; body?: string; tags?: string[] }) => {
        setFetchedArticle({
          category: data.tags?.[0]?.toUpperCase(),
          title: data.title,
          summary: data.body,
          content: data.body ? [data.body] : undefined,
        });
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setFetchedArticle(null);
        }
      });

    return () => controller.abort();
  }, [id]);

  const cardProps: ReadCardProps = id
    ? { ...fetchedArticle, ...props }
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
