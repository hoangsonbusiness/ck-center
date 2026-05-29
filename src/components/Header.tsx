import { motion } from "motion/react";
import { BookOpen, GraduationCap, MapPin, Phone, Star } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white bg-sky-50/90 backdrop-blur-md pt-4 pb-2">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg">
            <span className="text-white font-black text-2xl italic">CK</span>
          </div>
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold tracking-tight text-slate-800 leading-tight">
              Cool<span className="text-blue-600">Kid</span>
            </h1>
            <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest hidden sm:block">Học Tiếng Anh - Khơi Nguồn Sáng Tạo</p>
          </div>
        </div>

        <nav className="hidden md:flex gap-8">
          <a href="#about" className="font-semibold text-slate-600 hover:text-blue-600 transition-colors uppercase text-sm tracking-wide">Về chúng tôi</a>
          <a href="#courses" className="font-semibold text-slate-600 hover:text-blue-600 transition-colors uppercase text-sm tracking-wide">Khóa học</a>
          <a href="#pricing" className="font-semibold text-slate-600 hover:text-blue-600 transition-colors uppercase text-sm tracking-wide">Bảng giá</a>
          <a href="#contact" className="font-semibold text-slate-600 hover:text-blue-600 transition-colors uppercase text-sm tracking-wide">Liên hệ</a>
        </nav>

        <div className="flex items-center gap-6">
          <div className="hidden lg:block text-right">
            <p className="text-xs text-slate-400 font-medium tracking-wide">Hotline Tư Vấn</p>
            <p className="text-lg font-bold text-slate-800 underline decoration-blue-400">0349 873 346</p>
          </div>
          <a href="#contact" className="hidden sm:inline-flex h-11 items-center justify-center rounded-full bg-blue-600 px-8 font-bold text-white transition-transform hover:-translate-y-1 active:translate-y-0 shadow-lg shadow-blue-200">
            Đăng Ký Ngay
          </a>
        </div>
      </div>
    </header>
  );
}
