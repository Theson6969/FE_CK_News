import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaHome, FaSearch, FaBars, FaTimes } from "react-icons/fa";

const MENU_ITEMS = [
    { title: "Chính trị", slug: "chinh-tri", subs: ["Thời sự", "Xây dựng Đảng", "Đối ngoại"] },
    { title: "Thế giới", slug: "the-gioi", subs: ["Thời sự quốc tế", "Phân tích - Nhận định"] },
    { title: "Kinh tế", slug: "kinh-te", subs: ["Thị trường - Tài chính", "Doanh nghiệp"] },
    { title: "Xã hội", slug: "xa-hoi", subs: ["Đời sống", "Giao thông", "Môi trường"] },
    { title: "Văn hoá", slug: "van-hoa", subs: ["Di sản", "Nghệ thuật"] },
    { title: "Thể thao", slug: "the-thao", subs: ["Bóng đá", "Thể thao Việt Nam"] },
    { title: "Giáo dục", slug: "giao-duc", subs: ["Tuyển sinh", "Du học"] },
    { title: "Y tế", slug: "y-te" },
    { title: "Pháp luật", slug: "phap-luat" },
    { title: "Địa phương", slug: "dia-phuong" },
    { title: "Du lịch", slug: "du-lich" },
    { title: "Hồ sơ - Quân sự", slug: "ho-so-quan-su" },
    { title: "KH-CN", slug: "khoa-hoc-cong-nghe" },
];

export default function Menu() {
    const [openSearch, setOpenSearch] = useState(false);
    const [openAll, setOpenAll] = useState(false);
    const [keyword, setKeyword] = useState("");
    const navigate = useNavigate();

    const onSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (!keyword.trim()) return;
        navigate(`/search?q=${encodeURIComponent(keyword.trim())}`);
        setOpenSearch(false);
    };

    return (
        <nav className="btt-nav">
            <style>{`
        .btt-nav { background: #d9232d; position: sticky; top: 0; z-index: 99; font-family: Roboto, Arial, sans-serif; }
        .btt-wrap { max-width: 1140px; margin: 0 auto; padding: 0 15px; display: flex; align-items: center; height: 42px; }
        .btt-home { color: #ffd84d; display: flex; align-items: center; margin-right: 10px; }
        .btt-list { list-style: none; margin: 0; padding: 0; display: flex; flex: 1; height: 100%; }
        .btt-item { position: relative; height: 100%; display: flex; align-items: center; }
        .btt-link { color: #fff; text-decoration: none; font-size: 13.5px; font-weight: 700; text-transform: uppercase; padding: 0 8px; height: 100%; display: flex; align-items: center; white-space: nowrap; }
        .btt-item:hover .btt-link { background: #b51b24; color: #ffd84d; }
        .btt-sub { list-style: none; margin: 0; padding: 4px 0; position: absolute; top: 100%; left: 0; min-width: 190px; background: #fff; border-top: 2px solid #d9232d; box-shadow: 0 4px 12px rgba(0,0,0,.15); display: none; }
        .btt-item:hover .btt-sub { display: block; }
        .btt-sub a { display: block; padding: 8px 14px; font-size: 13.5px; color: #222; text-decoration: none; text-align: left; }
        .btt-sub a:hover { background: #f5f5f5; color: #d9232d; }
        .btt-btns { display: flex; gap: 10px; margin-left: 8px; }
        .btt-btns button { background: none; border: none; color: #fff; cursor: pointer; display: flex; padding: 4px; }
        .btt-btns button:hover { color: #ffd84d; }
        .btt-search { background: #f3f3f3; padding: 8px 15px; border-bottom: 1px solid #ddd; }
        .btt-search form { max-width: 1140px; margin: 0 auto; display: flex; justify-content: flex-end; gap: 6px; }
        .btt-search input { width: 280px; height: 34px; padding: 0 10px; border: 1px solid #ccc; outline: none; }
        .btt-search button { height: 34px; padding: 0 14px; background: #d9232d; color: #fff; border: none; cursor: pointer; }
        .btt-mega { background: #fff; border-bottom: 3px solid #d9232d; box-shadow: 0 6px 16px rgba(0,0,0,.12); padding: 16px; }
        .btt-mega-grid { max-width: 1140px; margin: 0 auto; display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; text-align: left; }
        .btt-mega-grid a { display: block; text-decoration: none; color: #444; font-size: 13px; margin-bottom: 4px; }
        .btt-mega-grid a.title { color: #d9232d; font-weight: 700; text-transform: uppercase; font-size: 14px; margin-bottom: 6px; }
      `}</style>

            <div className="btt-wrap">
                <Link to="/" className="btt-home" aria-label="Trang chủ"><FaHome size={19} /></Link>

                <ul className="btt-list">
                    {MENU_ITEMS.map((item) => (
                        <li key={item.slug} className="btt-item">
                            <Link to={`/danh-muc/${item.slug}`} className="btt-link">{item.title}</Link>
                            {item.subs && (
                                <ul className="btt-sub">
                                    {item.subs.map((sub) => (
                                        <li key={sub}><Link to={`/danh-muc/${item.slug}`}>{sub}</Link></li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    ))}
                </ul>

                <div className="btt-btns">
                    <button type="button" onClick={() => { setOpenSearch(!openSearch); setOpenAll(false); }}>
                        {openSearch ? <FaTimes size={16} /> : <FaSearch size={16} />}
                    </button>
                    <button type="button" onClick={() => { setOpenAll(!openAll); setOpenSearch(false); }}>
                        {openAll ? <FaTimes size={17} /> : <FaBars size={17} />}
                    </button>
                </div>
            </div>

            {openSearch && (
                <div className="btt-search">
                    <form onSubmit={onSearch}>
                        <input value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="Nhập từ khóa..." autoFocus />
                        <button type="submit">Tìm</button>
                    </form>
                </div>
            )}

            {openAll && (
                <div className="btt-mega">
                    <div className="btt-mega-grid">
                        {MENU_ITEMS.map((item) => (
                            <div key={item.slug}>
                                <Link to={`/danh-muc/${item.slug}`} className="title" onClick={() => setOpenAll(false)}>{item.title}</Link>
                                {item.subs?.map((sub) => (
                                    <Link key={sub} to={`/danh-muc/${item.slug}`} onClick={() => setOpenAll(false)}>{sub}</Link>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
}