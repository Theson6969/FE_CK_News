import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export interface BannerItem {
    image: string;
    link?: string;
    alt?: string;}
interface BannerProps {
    items: BannerItem[];
    interval?: number;
    className?: string;}

export default function Banner({items, interval = 5000, className = "",}: BannerProps) {
    const [index, setIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    useEffect(() => {
        if (items.length <= 1 || isPaused) return;
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % items.length);}, interval);
        return () => clearInterval(timer);},
        [items.length, interval, isPaused]);

    if (!items || items.length === 0) return null;
    const current = items[index];
    const isExternal = current.link?.startsWith("http");

    const handlePrev = (e: React.MouseEvent) => {
        e.preventDefault();
        setIndex((prev) => (prev - 1 + items.length) % items.length);
    };

    const handleNext = (e: React.MouseEvent) => {
        e.preventDefault();
        setIndex((prev) => (prev + 1) % items.length);
    };

    const bannerImage = (
        <img
            src={current.image}
            alt={current.alt || "Banner Báo Tin Tức"}
            className="w-full h-auto max-h-[220px] object-cover rounded border border-gray-200 transition-opacity duration-500"
        />
    );

    return (
        <div
            className={`max-w-7xl mx-auto px-4 ${className}`}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            <div className="relative group overflow-hidden rounded">
                {current.link ? (
                    isExternal ? (
                        <a
                            href={current.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block"
                        >
                            {bannerImage}
                        </a>
                    ):(<Link to={current.link} className="block">{bannerImage}</Link>)
                ) : (bannerImage)}
                {items.length > 1 && (
                    <>
                        <button
                            type="button"
                            onClick={handlePrev}
                            aria-label="Banner trước"
                            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 hover:bg-red-700 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition cursor-pointer"
                        >
                            <FaChevronLeft className="text-xs" />
                        </button>

                        <button
                            type="button"
                            onClick={handleNext}
                            aria-label="Banner tiếp theo"
                            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 hover:bg-red-700 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition cursor-pointer"
                        >
                            <FaChevronRight className="text-xs" />
                        </button>

                        <div className="absolute bottom-2 right-3 flex gap-1.5">
                            {items.map((_, idx) => (
                                <button
                                    key={idx}
                                    type="button"
                                    onClick={() => setIndex(idx)}
                                    aria-label={`Chuyển đến banner ${idx + 1}`}
                                    className={`h-2 rounded-full transition-all cursor-pointer ${
                                        idx === index
                                            ? "w-5 bg-red-700"
                                            : "w-2 bg-white/80 hover:bg-white"
                                    }`}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}