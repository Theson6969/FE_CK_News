import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaHome, FaSearch, FaBars, FaTimes } from "react-icons/fa";
import { menuData } from "../data/menu";

export default function Menu() {
    const [openSearch, setOpenSearch] = useState(false);
    const [openAll, setOpenAll] = useState(false);
    const [keyword, setKeyword] = useState("");
    const navigate = useNavigate();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (!keyword.trim()) return;
        navigate(`/search?q=${encodeURIComponent(keyword.trim())}`);
        setOpenSearch(false);
    };

    return (
        <nav className="bg-[#d9232d] text-white sticky top-0 z-50 shadow-sm">
            <div className="max-w-[1240px] mx-auto px-4 flex items-center justify-between h-11">
                <Link to="/" className="text-[#ffd84d] pr-3 hover:opacity-80">
                    <FaHome size={20} />
                </Link>

                <ul className="hidden lg:flex items-center flex-1 h-full justify-between">
                    {menuData.map((item) => (
                        <li key={item.slug} className="relative h-full flex items-center group">
                            <Link
                                to={`/${item.slug}`}
                                className="px-2 h-full flex items-center text-[13.5px] font-bold uppercase whitespace-nowrap hover:bg-[#b51b24] hover:text-[#ffd84d]"
                            >
                                {item.title}
                            </Link>

                            {item.children && (
                                <ul className="absolute left-0 top-full bg-white text-[#222] min-w-[200px] border-t-2 border-[#d9232d] shadow-lg hidden group-hover:block z-50">
                                    {item.children.map((sub) => (
                                        <li key={sub.slug}>
                                            <Link
                                                to={`/${sub.slug}`}
                                                className="block px-4 py-2.5 text-sm border-b border-gray-100 hover:bg-gray-50 hover:text-[#d9232d]"
                                            >
                                                {sub.title}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    ))}
                </ul>

                <div className="flex items-center gap-3 pl-3">
                    <button
                        type="button"
                        onClick={() => {
                            setOpenSearch(!openSearch);
                            setOpenAll(false);
                        }}
                        className="p-1.5 hover:text-[#ffd84d]"
                    >
                        {openSearch ? <FaTimes size={17} /> : <FaSearch size={17} />}
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setOpenAll(!openAll);
                            setOpenSearch(false);
                        }}
                        className="p-1.5 hover:text-[#ffd84d]"
                    >
                        {openAll ? <FaTimes size={18} /> : <FaBars size={18} />}
                    </button>
                </div>
            </div>

            {openSearch && (
                <div className="bg-[#f3f3f3] border-b border-gray-300 py-3">
                    <form onSubmit={handleSearch} className="max-w-[1240px] mx-auto px-4 flex justify-end gap-2">
                        <input
                            type="text"
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                            placeholder="Nhập từ khóa tìm kiếm..."
                            className="w-full max-w-md h-9 px-3 bg-white text-black border border-gray-300 text-sm outline-none focus:border-[#d9232d]"
                            autoFocus
                        />
                        <button type="submit" className="h-9 px-5 bg-[#004a8c] text-white text-sm font-medium hover:bg-[#003666]">
                            Tìm kiếm
                        </button>
                    </form>
                </div>
            )}

            {openAll && (
                <div className="bg-white text-[#222] border-b-3 border-[#d9232d] shadow-xl py-6">
                    <div className="max-w-[1240px] mx-auto px-4 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-6">
                        {menuData.map((item) => (
                            <div key={item.slug}>
                                <Link
                                    to={`/${item.slug}`}
                                    onClick={() => setOpenAll(false)}
                                    className="block font-bold uppercase text-sm text-[#d9232d] mb-2 hover:underline"
                                >
                                    {item.title}
                                </Link>
                                {item.children && (
                                    <ul className="space-y-1.5">
                                        {item.children.map((sub) => (
                                            <li key={sub.slug}>
                                                <Link
                                                    to={`/${sub.slug}`}
                                                    onClick={() => setOpenAll(false)}
                                                    className="text-sm text-gray-600 hover:text-[#d9232d]"
                                                >
                                                    {sub.title}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
}