import { motion } from "motion/react";
import { Smile, BookOpen, Users, Award } from "lucide-react";
import { cn } from "../lib/utils";

const features = [
  {
    icon: Smile,
    title: "Phương pháp vui học",
    description: "Học qua trò chơi, dự án thực tế giúp trẻ tiếp thu ngôn ngữ tự nhiên như tiếng mẹ đẻ.",
    color: "text-brand-pink",
    bg: "bg-pink-100"
  },
  {
    icon: Users,
    title: "Môi trường 100% tiếng Anh",
    description: "Tương tác liên tục với giáo viên xịn xò, rèn luyện phản xạ giao tiếp tự tin.",
    color: "text-brand-blue",
    bg: "bg-blue-100"
  },
  {
    icon: BookOpen,
    title: "Giáo trình chuẩn Quốc tế",
    description: "Sử dụng giáo trình bản quyền từ Cambridge, Oxford cập nhật mới nhất.",
    color: "text-brand-yellow",
    bg: "bg-yellow-100"
  },
  {
    icon: Award,
    title: "Cam kết đầu ra",
    description: "Lộ trình rõ ràng, cam kết đạt chứng chỉ Cambridge sau các cấp độ.",
    color: "text-brand-orange",
    bg: "bg-orange-100"
  }
];

export function Features() {
  return (
    <section id="about" className="relative">
      <div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-6 rounded-[2rem] border border-slate-100 hover:shadow-lg transition-all text-center flex flex-col items-center shadow-sm"
              >
                <div className={cn("h-16 w-16 rounded-2xl flex items-center justify-center mb-4", feature.bg, feature.color)}>
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2 leading-tight">{feature.title}</h3>
                <p className="text-slate-500 font-medium text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  );
}
