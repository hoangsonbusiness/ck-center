import { motion } from "motion/react";
import { ArrowRight, Sparkles, Star } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white rounded-[2.5rem] p-8 lg:p-12 border border-slate-100 shadow-xl shadow-blue-100/50">
      {/* Decorative background blobs hidden or adjusted to not break border radius */}
      <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-100/50 blur-3xl w-[500px] h-[500px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 rounded-full bg-yellow-100/50 blur-3xl w-[400px] h-[400px] pointer-events-none" />

      <div className="relative">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center lg:text-left flex flex-col h-full justify-center"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-yellow-100 px-4 py-1.5 text-xs font-bold text-yellow-700 uppercase italic shadow-sm mb-6 self-center lg:self-start">
              <Sparkles className="h-3 w-3" />
              <span>#1 Best Kid English Center</span>
            </div>
            
            <h2 className="text-4xl font-black tracking-tight text-slate-800 sm:text-5xl md:text-6xl mb-6 leading-[1.1]">
              Nơi Tiếng Anh Trở Thành Bản Năng <span className="text-blue-600">Thứ Hai.</span>
            </h2>
            
            <p className="mx-auto max-w-xl text-lg text-slate-600 lg:mx-0 mb-8 leading-relaxed">
              Tại CoolKid Đà Nẵng, chúng tôi kết hợp phương pháp học trực quan và môi trường 100% tiếng Anh để giúp trẻ phát triển toàn diện.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start mb-8">
              <a href="#contact" className="inline-flex h-14 items-center justify-center rounded-2xl bg-blue-900 px-8 text-lg font-black text-white uppercase transition-transform hover:-translate-y-1 shadow-xl shadow-blue-900/20 gap-2">
                Đăng ký tư vấn ngay
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>

            <div className="flex gap-4 items-center justify-center lg:justify-start pt-4 border-t border-slate-100">
              <div className="flex -space-x-4">
                <div className="w-12 h-12 rounded-full border-4 border-white bg-slate-200 flex items-center justify-center font-bold text-xs text-slate-700 z-10">+500</div>
                <div className="w-12 h-12 rounded-full border-4 border-white bg-blue-100 flex items-center justify-center font-bold text-xs text-blue-600 italic z-0">Kids</div>
              </div>
              <p className="text-sm text-slate-500 font-medium">Hơn 500+ học viên đã tin tưởng theo học.</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center w-full"
          >
            <div className="relative aspect-square w-full max-w-[280px] sm:max-w-md mx-auto">
              {/* Abstract decorative shapes mimicking a colorful classroom image */}
              <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-tr from-yellow-400 via-orange-400 to-pink-500 rotate-3 opacity-90 shadow-2xl"></div>
              <div className="absolute inset-0 rounded-[3rem] bg-blue-600 -rotate-3 overflow-hidden border-8 border-white shadow-xl flex items-center justify-center">
                 <img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1740&auto=format&fit=crop" alt="Kids learning English" className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity" />
              </div>
              
              {/* Floating badges */}
              <motion.div 
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-max max-w-[90%] rounded-2xl bg-white p-4 shadow-xl border border-slate-100 z-20"
              >
                <div className="flex items-center gap-3">
                  <div className="flex shrink-0 h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <Star className="h-5 w-5 fill-current" />
                  </div>
                  <div>
                    <div className="font-black text-slate-800 text-sm">4.9/5 Theo Đánh Giá</div>
                    <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide mt-0.5">Hàng ngàn học viên</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
