import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Banner from "../components/Banner";
import Footer from "../components/Footer";

const TOP_BANNERS = [
    "https://cdnmedia.baotintuc.vn/Upload/e9KtbhMhGWKbVEbjLhgKvQ/files/2025/01/banner-ky-nguyen-moi.jpg",
    "https://cdnmedia.baotintuc.vn/Upload/e9KtbhMhGWKbVEbjLhgKvQ/files/2025/01/banner-nghi-quyet-57.jpg",
];

export default function HomeLayout() {
    return (
        <div className="min-h-screen flex flex-col bg-white">
            <Header />

            <Banner images={TOP_BANNERS} className="container mx-auto" />

            <main className="container mx-auto flex-1 mt-6">
                <Outlet />
            </main>

            <Footer />
        </div>
    );
}