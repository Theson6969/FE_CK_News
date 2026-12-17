import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

interface User {
    name: string;
    email: string;
    password: string;
}

const DEFAULT_USERS: User[] = [
    { name: "Nguyễn Văn A", email: "ad@gmail.com", password: "123456" },
];

export default function Login() {
    const [isRegister, setIsRegister] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const getUsers = (): User[] => {
        const raw = localStorage.getItem("users");
        return raw ? JSON.parse(raw) : DEFAULT_USERS;
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        setError("");

        const users = getUsers();

        if (isRegister) {
            if (!name.trim() || !email.trim() || !password.trim()) {
                setError("Vui lòng nhập đầy đủ thông tin");
                return;
            }
            if (users.some((u) => u.email === email.trim())) {
                setError("Email này đã được đăng ký");
                return;
            }
            const newUser: User = { name: name.trim(), email: email.trim(), password };
            localStorage.setItem("users", JSON.stringify([...users, newUser]));
            localStorage.setItem("currentUser", JSON.stringify({ name: newUser.name, email: newUser.email }));
            navigate("/");
            return;
        }

        const found = users.find((u) => u.email === email.trim() && u.password === password);
        if (!found) {
            setError("Sai email hoặc mật khẩu (mẫu: admin@gmail.com / 123456)");
            return;
        }

        localStorage.setItem("currentUser", JSON.stringify({ name: found.name, email: found.email }));
        navigate("/");
    };

    return (
        <div className="min-h-screen flex flex-col bg-[#f5f5f5]">
            <Header />

            <main className="flex-1 flex items-center justify-center px-4 py-12">
                <div className="w-full max-w-md bg-white border border-gray-200 p-8 shadow-sm">
                    <h1 className="text-2xl font-bold uppercase text-center text-[#d9232d] mb-6">
                        {isRegister ? "Đăng ký tài khoản" : "Đăng nhập"}
                    </h1>

                    {error && (
                        <div className="bg-red-50 border border-red-200 text-[#d9232d] text-sm px-3 py-2 mb-4">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {isRegister && (
                            <div>
                                <label className="block text-sm font-medium mb-1">Họ và tên</label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Nhập họ tên"
                                    className="w-full h-10 px-3 border border-gray-300 text-sm outline-none focus:border-[#d9232d]"
                                />
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-medium mb-1">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="admin@gmail.com"
                                className="w-full h-10 px-3 border border-gray-300 text-sm outline-none focus:border-[#d9232d]"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Mật khẩu</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••"
                                className="w-full h-10 px-3 border border-gray-300 text-sm outline-none focus:border-[#d9232d]"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full h-10 bg-[#d9232d] text-white font-bold uppercase text-sm hover:bg-[#b51b24] transition cursor-pointer"
                        >
                            {isRegister ? "Đăng ký" : "Đăng nhập"}
                        </button>
                    </form>

                    <p className="text-center text-sm text-gray-600 mt-5">
                        {isRegister ? "Đã có tài khoản? " : "Chưa có tài khoản? "}
                        <button
                            type="button"
                            onClick={() => {
                                setIsRegister(!isRegister);
                                setError("");
                            }}
                            className="text-[#d9232d] font-bold hover:underline cursor-pointer"
                        >
                            {isRegister ? "Đăng nhập ngay" : "Đăng ký ngay"}
                        </button>
                    </p>
                </div>
            </main>

            <Footer />
        </div>
    );
}