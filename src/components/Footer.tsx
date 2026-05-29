import { GraduationCap, Facebook, Youtube, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 w-full">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
        <p>© {new Date().getFullYear()} CoolKid Academy Danang</p>
        <div className="flex gap-4">
          <span className="hover:text-blue-600 transition-colors cursor-pointer">Facebook: /coolkiddn</span>
          <span className="hover:text-blue-600 transition-colors cursor-pointer">Email: coolkiddn@gmail.com</span>
        </div>
      </div>
    </footer>
  );
}
