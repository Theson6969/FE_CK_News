import { Link } from "react-router-dom";
import { menuData } from "../data/menu";

export const Footer = () => {
    return (
        <footer className="bg-[#f5f5f5] text-[#333] border-t-3 border-[#d9232d] mt-10 text-sm">
                        <div className="bg-white border-b border-gray-200 py-3">
                <div className="container mx-auto px-4 flex flex-wrap gap-x-5 gap-y-2 font-bold text-[#222]">
                    <Link to="/" className="hover:text-[#d9232d]">TRANG CHỦ</Link>
                    {menuData.map((item) => (
                        <Link key={item.slug} to={`/${item.slug}`} className="hover:text-[#d9232d]">
                            {item.title}
                        </Link>
                    ))}
                </div>
            </div>

            {/* Nội dung 3 cột */}
            <div className="container mx-auto px-4 py-7 grid grid-cols-1 md:grid-cols-[25%_42%_33%] gap-6 items-start">
                <div className="flex flex-col items-center text-center">
                    <Link to="/">
                        <img src="/images/logo-tintuc.png" alt="Báo Tin Tức" className="h-16 mb-2" />
                    </Link>
                    <p className="font-bold text-xs uppercase text-gray-600">
                        Thông tấn xã Việt Nam
                    </p>
                </div>

                <div className="space-y-1.5 leading-6">
                    <p className="font-bold text-base uppercase text-[#111]">
                        Kênh thông tin của Chính phủ do TTXVN phát hành
                    </p>
                    <p>Giấy phép xuất bản số: <b>172/GP-BTTTT</b> do Bộ TT&TT cấp.</p>
                    <p>Tổng biên tập: <b>Ninh Hồng Nga</b></p>
                    <p className="text-gray-500 text-xs pt-1">
                        © Ghi rõ nguồn "Báo Tin Tức - TTXVN" khi phát hành lại thông tin từ website này.
                    </p>
                </div>

                <div className="space-y-4">
                    <div>
                        <h3 className="font-bold uppercase text-[#111] mb-1">Tòa soạn & Liên hệ</h3>
                        <p className="leading-6">
                            Địa chỉ: Số 5 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội<br />
                            Điện thoại: (024) 3824 8605 — Hotline: <b className="text-[#d9232d]">0914.914.999</b><br />
                            Email: toasoan@baotintuc.vn
                        </p>
                    </div>

                    <div>
                        <h3 className="font-bold uppercase text-[#111] mb-1">Quảng cáo & Truyền thông</h3>
                        <p>Hotline: <b>(024) 3933 0335</b></p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;