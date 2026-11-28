// @ts-nocheck
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaSearch, FaChevronDown } from "react-icons/fa";
import "./error_style.css";

// @ts-ignore
import errorImg from "../assets/404.png";

const SORT_OPTIONS = [
  "Theo tiêu đề",
  "Theo ngày",
  "Theo lượt xem"
];

export const Error: React.FC = () => {
  const [keyword, setKeyword] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>(SORT_OPTIONS[0]);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (keyword.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(keyword.trim())}&sort=${encodeURIComponent(sortBy)}`;
    }
  };

  return (
    <div className="notfound-container">
      {/* 404 Illustration */}
      <div className="notfound-img-wrap">
        <img
          src={errorImg}
          alt="404 Không tìm thấy trang"
          className="notfound-img"
          loading="eager"
        />
      </div>

      {/* Subtitle */}
      <h2 className="notfound-title">Không tìm thấy đường dẫn này</h2>

      {/* Suggestion text */}
      <p className="notfound-desc">
        Bạn có thể truy cập vào{" "}
        <Link to="/" className="notfound-link-home">
          trang chủ
        </Link>{" "}
        hoặc sử dụng ô dưới đây để tìm kiếm
      </p>

      {/* Search Bar */}
      <form className="notfound-search-bar" onSubmit={handleSearch}>
        <div className="notfound-input-wrap">
          <input
            type="text"
            className="notfound-input"
            placeholder="Nhập từ khóa cần tìm"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            aria-label="Nhập từ khóa cần tìm"
          />
        </div>

        <div className="notfound-divider" />

        <div className="notfound-select-wrap">
          <select
            className="notfound-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Tùy chọn sắp xếp"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <span className="notfound-chevron">
            <FaChevronDown />
          </span>
        </div>

        <button type="submit" className="notfound-btn-submit">
          <FaSearch className="notfound-btn-icon" />
          <span>Tìm kiếm</span>
        </button>
      </form>
    </div>
  );
};

export default Error;
