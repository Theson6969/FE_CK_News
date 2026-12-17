import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    FaFacebookF,
    FaYoutube,
    FaTiktok,
    FaPhoneAlt,
    FaChartLine,
    FaUser,
    FaSignOutAlt,
    FaMoon,
    FaSun,
} from "react-icons/fa";
import Menu from "./Menu";

const EVENTS = [
    { label: "Kỷ nguyên vươn mình của dân tộc", href: "/chinh-tri" },
    { label: "Thực hiện Nghị quyết 57-NQ/TW", href: "/khoa-hoc-cong-nghe" },
    { label: "Đảm bảo an ninh năng lượng quốc gia", href: "/kinh-te" },
    { label: "Đại hội XIV Công đoàn Việt Nam", href: "/xa-hoi" },
    { label: "APEC 2027 - Phú Quốc", href: "/du-lich" },
];

const WEEKDAYS = ["Chủ nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];

function formatDateTime(d: Date) {
    const pad = (n: number) => (n < 10 ? `0${n}` : String(n));
    return `${WEEKDAYS[d.getDay()]}, ${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} | ${pad(d.getHours())}:${pad(d.getMinutes())} (GMT+7)`;
}

export default function Header() {
    const [now, setNow] = useState(new Date());
    const [isDark, setIsDark] = useState(() => localStorage.getItem("theme") === "dark");
    const [user, setUser] = useState<{ name: string; email: string } | null>(() => {
        const raw = localStorage.getItem("currentUser");
        return raw ? JSON.parse(raw) : null;
    });
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    }, [isDark]);

    const handleLogout = () => {
        localStorage.removeItem("currentUser");
        setUser(null);
        navigate("/");
    };

    return (
        <header className="w-full bg-white">
            <div className="bg-[#f5f5f5] border-b border-gray-200 text-xs text-gray-600">
                <div className="max-w-[1240px] mx-auto px-4 h-8 flex items-center justify-between">
                    <span>{formatDateTime(now)}</span>

                    <div className="flex items-center gap-4">
                        <div className="hidden md:flex items-center gap-4">
                            <a href="https://vnanet.vn" target="_blank" rel="noreferrer" className="hover:text-[#d9232d]">TTXVN</a>
                            <a href="https://www.vietnamplus.vn" target="_blank" rel="noreferrer" className="hover:text-[#d9232d]">VietnamPlus</a>
                            <a href="https://thethaovanhoa.vn" target="_blank" rel="noreferrer" className="hover:text-[#d9232d]">Thể thao & Văn hóa</a>
                            <a href="https://vietnam.vnanet.vn" target="_blank" rel="noreferrer" className="hover:text-[#d9232d]">Báo Ảnh Việt Nam</a>
                        </div>

                        <div className="h-3.5 w-px bg-gray-300 hidden md:block" />

                        <button
                            type="button"
                            onClick={() => setIsDark(!isDark)}
                            className="flex items-center gap-1 hover:text-[#d9232d] cursor-pointer"
                            title="Đổi giao diện Sáng / Tối"
                        >
                            {isDark ? <FaSun className="text-[#ffd84d]" size={13} /> : <FaMoon size={12} />}
                            <span>{isDark ? "Sáng" : "Tối"}</span>
                        </button>

                        <div className="h-3.5 w-px bg-gray-300" />

                        {user ? (
                            <div className="flex items-center gap-3">
                <span className="flex items-center gap-1 font-medium text-[#222]">
                  <FaUser size={11} className="text-[#d9232d]" />
                    {user.name}
                </span>
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="flex items-center gap-1 text-[#d9232d] hover:underline cursor-pointer"
                                >
                                    <FaSignOutAlt size={12} />
                                    Đăng xuất
                                </button>
                            </div>
                        ) : (
                            <Link to="/login" className="flex items-center gap-1 font-medium text-[#d9232d] hover:underline">
                                <FaUser size={11} />
                                Đăng nhập
                            </Link>
                        )}
                    </div>
                </div>
            </div>

            <div className="max-w-[1240px] mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
                <Link to="/" className="shrink-0">
                    <img src="/images/logo-tintuc.png" alt="Báo Tin Tức - TTXVN" className="h-16 md:h-20 object-contain" />
                </Link>

                <div className="flex flex-col items-center md:items-end gap-2">
                    <div className="flex items-center gap-4 text-sm text-gray-700">
            <span className="flex items-center gap-1.5">
              <FaPhoneAlt className="text-[#d9232d]" size={13} />
              Đường dây nóng: <b className="text-[#d9232d]">0914.914.999</b>
            </span>

                        <div className="flex items-center gap-2">
                            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-7 h-7 rounded-full bg-[#3b5998] text-white flex items-center justify-center hover:opacity-85">
                                <FaFacebookF size={13} />
                            </a>
                            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-7 h-7 rounded-full bg-[#e5202e] text-white flex items-center justify-center hover:opacity-85">
                                <FaYoutube size={14} />
                            </a>
                            <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center hover:opacity-85">
                                <FaTiktok size={13} />
                            </a>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 text-xs font-bold uppercase">
                        <Link to="/tin-tuc-chuyen-de" className="px-3 py-1 border border-[#d9232d] text-[#d9232d] hover:bg-[#d9232d] hover:text-white transition">
                            Tin tức Chuyên đề
                        </Link>
                        <Link to="/ho-so-quan-su" className="px-3 py-1 border border-gray-300 text-gray-700 hover:border-[#d9232d] hover:text-[#d9232d] transition">
                            ePaper - Báo in
                        </Link>
                    </div>
                </div>
            </div>

            <Menu />

            <div className="bg-[#f3f3f3] border-b border-gray-200">
                <div className="max-w-[1240px] mx-auto px-4 h-11 flex items-center gap-3 overflow-hidden">
          <span className="flex items-center gap-1.5 text-[#d9232d] font-bold text-sm uppercase whitespace-nowrap shrink-0">
            <FaChartLine />
            Dòng sự kiện:
          </span>

                    <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar">
                        {EVENTS.map((ev) => (
                            <Link
                                key={ev.label}
                                to={ev.href}
                                className="bg-white border border-gray-200 px-3 py-1 rounded-full text-xs md:text-sm text-gray-800 whitespace-nowrap hover:text-[#d9232d] hover:border-[#d9232d]"
                            >
                                {ev.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </header>
    );
}