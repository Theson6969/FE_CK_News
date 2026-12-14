import { ARTICLES, type Article } from "../data/articles";

export const PROXY_URL = "https://proxy.cors.dev/";

export const RSS_FEEDS = {
  home: "https://baotintuc.vn/rss/home.rss",
  chinhTri: "https://baotintuc.vn/rss/chinh-tri-321.rss",
  xayDungDang: "https://baotintuc.vn/rss/xay-dung-dang-1623.rss",
  theGioi: "https://baotintuc.vn/rss/the-gioi-130.rss",
  kinhTe: "https://baotintuc.vn/rss/kinh-te-128.rss",
  xaHoi: "https://baotintuc.vn/rss/xa-hoi-129.rss",
  vanHoa: "https://baotintuc.vn/rss/van-hoa-158.rss",
  theThao: "https://baotintuc.vn/rss/the-thao-273.rss",
  giaoDuc: "https://baotintuc.vn/rss/giao-duc-135.rss",
  yTe: "https://baotintuc.vn/rss/y-te-564.rss",
  phapLuat: "https://baotintuc.vn/rss/phap-luat-475.rss",
  diaPhuong: "https://baotintuc.vn/rss/dia-phuong-529.rss",
  duLich: "https://baotintuc.vn/rss/du-lich-132.rss",
  hoSoQuanSu: "https://baotintuc.vn/rss/ho-so-quan-su-556.rss",
  khoaHocCongNghe: "https://baotintuc.vn/rss/khoa-hoc-cong-nghe-131.rss",
} as const;

export const CATEGORY_RSS_MAP: Record<string,keyof typeof RSS_FEEDS> = {
  "/chinh-tri": "chinhTri",
  "/the-gioi": "theGioi",
  "/kinh-te": "kinhTe",
  "/xa-hoi": "xaHoi",
  "/van-hoa": "vanHoa",
  "/the-thao": "theThao",
  "/giao-duc": "giaoDuc",
  "/y-te": "yTe",
  "/phap-luat": "phapLuat",
  "/dia-phuong": "diaPhuong",
  "/du-lich": "duLich",
  "/ho-so-quan-su": "hoSoQuanSu",
  "/khoa-hoc-cong-nghe": "khoaHocCongNghe",
};

const CACHE_TTL_MS = 5 * 60 * 1000;
const rssCache = new Map<string, { timestamp: number; items: Article[] }>();

// Tạo ảnh dự phòng dạng SVG nếu bài viết RSS không có ảnh đính kèm
function createFallbackThumb(category: string): string {
  const label = (category || "TIN TỨC").toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="300" viewBox="0 0 480 300">
    <rect width="480" height="300" fill="#9b1c24"/>
    <rect x="28" y="210" width="90" height="6" rx="3" fill="#ffd84d"/>
    <text x="28" y="248" fill="#ffffff" font-family="Arial, sans-serif" font-size="20" font-weight="700">${label}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

// Trích xuất đoạn tóm tắt thuần văn bản và URL ảnh từ chuỗi HTML trong thẻ description
function parseDescriptionHtml(descHtml: string): { summary: string; imgSrc: string } {
  if (!descHtml) return { summary: "", imgSrc: "" };

  const doc = new DOMParser().parseFromString(descHtml, "text/html");
  const imgSrc = doc.querySelector("img")?.getAttribute("src")?.trim() ?? "";

  const firstParagraph = doc.querySelector("p")?.textContent?.trim();
  if (firstParagraph) {
    return { summary: firstParagraph, imgSrc };
  }

  // Xóa danh sách tin liên quan (ul) trước khi lấy văn bản dự phòng
  doc.querySelectorAll("ul, ol").forEach((el) => el.remove());
  const text = doc.body.textContent?.replace(/\s+/g, " ").trim() ?? "";
  return { summary: text, imgSrc };
}

// Chuyển đổi chuỗi ngày pubDate của RSS sang định dạng ISO
function parseRssPubDate(pubDateRaw: string): string {
  const parsed = new Date(pubDateRaw);
  if (Number.isNaN(parsed.getTime())) {
    return new Date().toISOString();
  }
  return parsed.toISOString();
}

// Tạo slug từ đường dẫn bài báo gốc
function extractSlugFromLink(link: string, fallbackId: string): string {
  if (!link) return fallbackId;
  const clean = link.split("?")[0].replace(/\/+$/, "");
  const lastSegment = clean.split("/").pop() ?? fallbackId;
  return lastSegment.replace(/\.html?$/i, "") || fallbackId;
}

// Lấy nội dung text của thẻ con đầu tiên khớp tên trong một phần tử XML
function getXmlText(parent: Element, tagName: string): string {
  return parent.getElementsByTagName(tagName)[0]?.textContent?.trim() ?? "";
}

// Phân tích chuỗi XML RSS của baotintuc.vn thành danh sách Article
export function parseRssXml(xmlText: string, defaultCategory = "Tin tức"): Article[] {
  const xmlDoc = new DOMParser().parseFromString(xmlText, "text/xml");
  const parserError = xmlDoc.querySelector("parsererror");
  if (parserError) {
    throw new Error("Không thể phân tích dữ liệu XML RSS");
  }

  const channelTitle = getXmlText(xmlDoc.documentElement, "title") || "Báo Tin tức - TTXVN";
  const items = Array.from(xmlDoc.getElementsByTagName("item"));

  return items
    .map((item, index): Article | null => {
      const title = getXmlText(item, "title");
      const link = getXmlText(item, "link");
      if (!title || !link) return null;

      const guid = getXmlText(item, "guid") || link;
      const category = getXmlText(item, "category") || defaultCategory;
      const pubDateRaw = getXmlText(item, "pubDate") || getXmlText(item, "updated");
      const descriptionRaw = getXmlText(item, "description");
      const { summary, imgSrc } = parseDescriptionHtml(descriptionRaw);

      const imageTag = getXmlText(item, "image");
      const thumbTag = getXmlText(item, "thumb");
      const enclosureUrl =
        item.getElementsByTagName("enclosure")[0]?.getAttribute("url")?.trim() ?? "";
      const image = imageTag || thumbTag || imgSrc || enclosureUrl || createFallbackThumb(category);

      const author =
        getXmlText(item, "author") ||
        getXmlText(item, "dc:creator") ||
        channelTitle;

      return {
        id: guid,
        title,
        slug: extractSlugFromLink(link, `rss-${index}`),
        link,
        summary: summary || title,
        content: summary || title,
        author,
        category,
        publishedAt: parseRssPubDate(pubDateRaw),
        views: Math.max(1000, 30000 - index * 950),
        image,
      };
    })
    .filter((item): item is Article => item !== null);
}

// Fetch và parse một kênh RSS thông qua PROXY_URL, có cache 5 phút
export async function fetchRssFeed(
  rssUrl: string,
  defaultCategory = "Tin tức"
): Promise<Article[]> {
  const cached = rssCache.get(rssUrl);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return cached.items;
  }

  const response = await fetch(`${PROXY_URL}${rssUrl}`);
  if (!response.ok) {
    throw new Error(`Lỗi tải RSS (${response.status}): ${rssUrl}`);
  }

  const xmlText = await response.text();
  const items = parseRssXml(xmlText, defaultCategory);
  rssCache.set(rssUrl, { timestamp: Date.now(), items });
  return items;
}

// Gộp và loại bỏ bài viết trùng lặp dựa trên link hoặc tiêu đề
export function deduplicateArticles(lists: Article[][]): Article[] {
  const seen = new Set<string>();
  const merged: Article[] = [];

  for (const list of lists) {
    for (const article of list) {
      const key = (article.link || article.title).toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      merged.push(article);
    }
  }

  return merged;
}

// Tải nhiều kênh RSS phục vụ trang tìm kiếm, tự động dự phòng về dữ liệu mẫu nếu lỗi mạng
export async function fetchSearchPoolArticles(): Promise<Article[]> {
  const feedConfigs: Array<{ url: string; category: string }> = [
    { url: RSS_FEEDS.home, category: "Tin tức" },
    { url: RSS_FEEDS.chinhTri, category: "Chính trị" },
    { url: RSS_FEEDS.xayDungDang, category: "Xây dựng Đảng" },
    { url: RSS_FEEDS.theGioi, category: "Thế giới" },
    { url: RSS_FEEDS.kinhTe, category: "Kinh tế" },
    { url: RSS_FEEDS.xaHoi, category: "Xã hội" },
    { url: RSS_FEEDS.khoaHocCongNghe, category: "Khoa học công nghệ" },
  ];

  const settled = await Promise.allSettled(
    feedConfigs.map((cfg) => fetchRssFeed(cfg.url, cfg.category))
  );

  const successfulLists = settled
    .filter((res): res is PromiseFulfilledResult<Article[]> => res.status === "fulfilled")
    .map((res) => res.value);

  const combined = deduplicateArticles(successfulLists);
  return combined.length > 0 ? combined : ARTICLES;
}

const articleContentCache = new Map<string, string[]>();

// Tải nội dung chi tiết của một bài báo từ baotintuc.vn qua PROXY_URL
export async function fetchArticleContent(articleUrl: string): Promise<string[]> {
  const cached = articleContentCache.get(articleUrl);
  if (cached) return cached;

  const response = await fetch(`${PROXY_URL}${articleUrl}`);
  if (!response.ok) {
    throw new Error(`Lỗi tải bài viết (${response.status}): ${articleUrl}`);
  }

  const html = await response.text();
  const doc = new DOMParser().parseFromString(html, "text/html");

  const selectors = [
    ".detail-content p",
    ".contents p",
    "#divNewsContent p",
    ".news-content p",
    "article p",
  ];

  let paragraphs: string[] = [];
  for (const selector of selectors) {
    const nodes = Array.from(doc.querySelectorAll(selector));
    const texts = nodes
      .map((el) => el.textContent?.replace(/\s+/g, " ").trim() ?? "")
      .filter((t) => t.length > 0);
    if (texts.length > 0) {
      paragraphs = texts;
      break;
    }
  }

  if (paragraphs.length > 0) {
    articleContentCache.set(articleUrl, paragraphs);
  }
  return paragraphs;
}
