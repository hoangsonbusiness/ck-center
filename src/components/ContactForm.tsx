import { useState } from "react";
import { motion } from "motion/react";
import { Send, MapPin, Phone, Mail } from "lucide-react";

export function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1000);
  };

  return (
    <section id="contact" className="bg-yellow-400 rounded-[2.5rem] p-8 lg:p-12 flex flex-col border border-yellow-500 shadow-xl relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 -translate-y-1/3 translate-x-1/3 rounded-full bg-white/20 blur-3xl w-[600px] h-[600px] pointer-events-none" />
      
      <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Info Side */}
        <div className="space-y-8">
          <div>
            <h2 className="text-3xl font-black tracking-tight text-blue-900 sm:text-5xl mb-6">
              Nhận Tư Vấn Miễn Phí
            </h2>
            <p className="text-blue-900/80 text-lg max-w-md font-medium">
              Chuyên viên tư vấn của CoolKid sẽ liên hệ lại với ba mẹ trong vòng 24h làm việc.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm shrink-0">
                <MapPin className="h-6 w-6 text-blue-900" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-blue-900">Cơ sở Đà Nẵng</h4>
                <p className="text-blue-900/80 mt-1">27 Thái Thị Bôi, Thanh Khê, Đà Nẵng</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm shrink-0">
                <Phone className="h-6 w-6 text-blue-900" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-blue-900">Hotline tư vấn</h4>
                <p className="text-blue-900/80 mt-1">0349 873 346 (Zalo hỗ trợ 24/7)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form Side */}
        <div className="bg-white/10 backdrop-blur-sm rounded-[2rem] p-8 border border-white/20">
          {isSubmitted ? (
             <motion.div 
              initial={{ opacity: 0, scale: 0.9 }} 
              animate={{ opacity: 1, scale: 1 }} 
              className="text-center py-10"
             >
               <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 mb-6">
                 <Send className="h-10 w-10 text-green-600" />
               </div>
               <h3 className="text-2xl font-black text-blue-900 mb-2">Gửi thành công!</h3>
               <p className="text-blue-900/80 font-medium">Cảm ơn ba mẹ đã quan tâm. Chúng tôi sẽ gọi lại sớm nhất.</p>
             </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="text-[10px] font-black text-blue-800 uppercase ml-2 block mb-1">Tên của bé / Phụ huynh</label>
                <input required type="text" id="name" className="w-full bg-white border-none rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-600 outline-none" placeholder="Nguyễn Văn A" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="phone" className="text-[10px] font-black text-blue-800 uppercase ml-2 block mb-1">Số điện thoại</label>
                  <input required type="tel" id="phone" className="w-full bg-white border-none rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-600 outline-none" placeholder="09xx..." />
                </div>
                <div>
                  <label htmlFor="age" className="text-[10px] font-black text-blue-800 uppercase ml-2 block mb-1">Tuổi của bé</label>
                  <input required type="number" id="age" min="3" max="18" className="w-full bg-white border-none rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-600 outline-none" placeholder="VD: 6" />
                </div>
              </div>

              <div>
                <label htmlFor="course" className="text-[10px] font-black text-blue-800 uppercase ml-2 block mb-1">Quan tâm khóa học</label>
                <select id="course" className="w-full bg-white border-none rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-600 outline-none">
                  <option value="">Chọn khóa học phù hợp</option>
                  <option value="mam-non">Tiếng Anh Mầm Non (4-6t)</option>
                  <option value="thieu-nhi">Tiếng Anh Thiếu Nhi (6-11t)</option>
                  <option value="thieu-nien">Tiếng Anh Thiếu Niên (11-15t)</option>
                  <option value="khac">Khác / Cần tư vấn thêm</option>
                </select>
              </div>

              <div className="pt-2">
                <button type="submit" className="w-full bg-blue-900 text-white py-4 rounded-2xl font-black text-lg uppercase shadow-xl transition-transform hover:-translate-y-1">
                  Gửi Yêu Cầu
                </button>
                <p className="text-center text-[10px] text-blue-800 mt-3 font-bold uppercase tracking-wide">
                  Chúng tôi sẽ gọi lại trong vòng 15 phút
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
