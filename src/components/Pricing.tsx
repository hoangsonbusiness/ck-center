import { motion } from "motion/react";
import { DollarSign } from "lucide-react";

const pricingData = [
  { course: "Tiếng Anh Mầm Non (4-6 tuổi)", price: "2.500.000đ", duration: "1 Khóa (3 tháng)", sessions: "24 buổi" },
  { course: "Thiếu Nhi Cambridge (6-11 tuổi)", price: "3.200.000đ", duration: "1 Khóa (3 tháng)", sessions: "24 buổi" },
  { course: "Thiếu Niên (11-15 tuổi)", price: "3.800.000đ", duration: "1 Khóa (3 tháng)", sessions: "24 buổi" },
  { course: "Lớp VIP 1 kèm 1", price: "400.000đ", duration: "1 Buổi", sessions: "Tùy chọn" },
];

export function Pricing() {
  return (
    <section id="pricing" className="bg-white rounded-[2.5rem] p-8 lg:p-12 border border-slate-100 shadow-lg relative overflow-hidden">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-2xl font-black text-slate-800">
            Bảng Giá Học Phí Ưu Đãi
            <span className="text-blue-600 font-medium text-sm ml-2 italic underline text-xs block sm:inline mt-2 sm:mt-0">*Học phí tính theo quý 3 tháng</span>
          </h2>
        </div>
        <div className="text-right">
          <span className="bg-green-100 text-green-700 text-[10px] font-bold px-3 py-1.5 rounded-full inline-block">GIẢM 20% NHÓM 3 NGƯỜI</span>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
        {pricingData.map((item, index) => (
          <div key={index} className="lg:border-r border-slate-100 lg:pr-6 last:border-0 last:pr-0">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{item.course}</p>
            <p className="text-3xl font-black text-slate-800 tracking-tight my-1">
              {item.price.replace('đ', '')}
              <span className="text-sm font-normal text-slate-400 ml-1 italic inline-block">đ</span>
            </p>
            <p className="text-[10px] text-slate-500 font-medium">
              - {item.sessions}, {item.duration}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
