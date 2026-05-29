import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import { cn } from "../lib/utils";

const courses = [
  {
    id: "kindergarten",
    title: "Tiếng Anh Mầm Non",
    age: "4 - 6 tuổi",
    description: "Khơi dậy hứng thú học tập qua trò chơi, bài hát và hoạt động thể chất TPR.",
    color: "bg-brand-pink",
    features: [
      "Làm quen với ngữ âm cơ bản",
      "Học qua trò chơi vận động",
      "Giáo viên nước ngoài 50%"
    ]
  },
  {
    id: "kids",
    title: "Tiếng Anh Thiếu Nhi",
    age: "6 - 11 tuổi",
    description: "Phát triển toàn diện 4 kỹ năng Nghe - Nói - Đọc - Viết theo chuẩn Cambridge.",
    color: "bg-brand-orange",
    isPopular: true,
    features: [
      "Chuẩn đầu ra Cambridge Starters/Movers/Flyers",
      "Hoạt động ngoại khóa đa dạng",
      "Giáo viên bản ngữ 100%"
    ]
  },
  {
    id: "teens",
    title: "Tiếng Anh Thiếu Niên",
    age: "11 - 15 tuổi",
    description: "Mở rộng kiến thức, chuẩn bị nền tảng vững chắc cho IELTS và các kỳ thi học thuật.",
    color: "bg-brand-blue",
    features: [
      "Ngữ pháp chuyên sâu",
      "Kỹ năng thuyết trình, phản biện",
      "Định hướng IELTS sớm"
    ]
  }
];

export function Courses() {
  return (
    <section id="courses" className="bg-blue-600 rounded-[2.5rem] p-8 lg:p-12 text-white flex flex-col shadow-xl">
      <div className="text-center md:text-left mb-8 flex flex-col md:flex-row md:justify-between md:items-end gap-4">
        <div>
          <h2 className="text-3xl font-black text-white italic mb-2">
            Các Khóa Học Nổi Bật
          </h2>
          <p className="text-blue-100 max-w-xl">
            Lộ trình học tập cá nhân hóa, phù hợp với từng độ tuổi và năng lực của trẻ.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {courses.map((course, idx) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white/10 p-6 rounded-2xl border border-white/10 hover:bg-white/20 transition-all flex flex-col h-full"
          >
            <div className="flex justify-between items-start mb-4">
              <span className="font-black text-xl uppercase tracking-tight">{course.title}</span>
              <span className="bg-yellow-400 text-blue-900 text-xs font-bold px-2 py-1 rounded whitespace-nowrap ml-4">
                {course.age.toUpperCase()}
              </span>
            </div>
            
            <p className="text-blue-50 text-sm mb-6 flex-grow">{course.description}</p>
            
            <div className="space-y-3 mb-6">
              {course.features.map((feature, i) => (
                <div key={i} className="flex items-start gap-2 text-blue-100 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-yellow-400 shrink-0 mt-0.5" />
                  <span className="font-medium text-left">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
