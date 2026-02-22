import { motion } from 'framer-motion'
import { ArrowRight, Shield, Clock, MapPin } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: 'easeOut' },
  }),
}

const stats = [
  { icon: Shield, value: '340+', label: 'объектов сдано' },
  { icon: Clock, value: '1 день', label: 'срок монтажа' },
  { icon: MapPin, value: '150 км', label: 'радиус работ' },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0f2c4a]">
      {/* Background pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#2ecc71]/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-[#1a4068] blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#1a4068]/30 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <div>
            {/* Badge */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#2ecc71]/15 border border-[#2ecc71]/30 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#2ecc71] animate-pulse" />
              <span className="text-[#2ecc71] text-xs font-semibold uppercase tracking-wider">
                Монтаж в СПб и Ленобласти
              </span>
            </motion.div>

            {/* H1 */}
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.1}
              className="text-4xl sm:text-5xl lg:text-[3.25rem] font-black text-white leading-[1.1] tracking-tight mb-6"
            >
              Септик в СПб:{' '}
              <span className="text-[#2ecc71]">цена по договору,</span>{' '}
              не всплывёт, монтаж за день.
            </motion.h1>

            {/* Subtext */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.2}
              className="text-lg text-white/75 leading-relaxed mb-8 max-w-xl"
            >
              Устанавливаем автономные канализации в сложных грунтах Ленобласти
              без скрытых накруток за плывун или якорение.
              Работают штатные славянские бригады.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.3}
              className="flex flex-col sm:flex-row gap-3 mb-10"
            >
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#2ecc71] hover:bg-[#27ae60] text-white font-bold text-base transition-all duration-200 shadow-lg shadow-[#2ecc71]/20 hover:shadow-[#2ecc71]/30 hover:-translate-y-0.5 group"
              >
                Получить смету с фиксированной ценой
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="tel:+78123330000"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl border border-white/20 text-white font-semibold text-base hover:bg-white/10 transition-all duration-200"
              >
                Позвонить
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.4}
              className="flex flex-wrap gap-6"
            >
              {stats.map(({ icon: Icon, value, label }) => (
                <div key={label} className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className="text-[#2ecc71]" />
                  </div>
                  <div>
                    <div className="text-white font-bold text-base leading-none">{value}</div>
                    <div className="text-white/50 text-xs mt-0.5">{label}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Visual Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
            className="hidden lg:block"
          >
            <div className="relative">
              {/* Main card */}
              <div className="rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-[#2ecc71]/10 rounded-full blur-2xl" />

                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#2ecc71]/20 flex items-center justify-center">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" stroke="#2ecc71" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M9 22V12h6v10" stroke="#2ecc71" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div>
                      <div className="text-white font-bold text-sm">Типовой объект</div>
                      <div className="text-white/50 text-xs">Левашово, участок 15 сот.</div>
                    </div>
                  </div>

                  {/* Price breakdown */}
                  <div className="space-y-3 mb-6">
                    {[
                      { label: 'Септик Топас 5 Long', price: '89 500 ₽' },
                      { label: 'Монтажные работы', price: '24 000 ₽' },
                      { label: 'Якорение (плывун)', price: 'включено' },
                      { label: 'Гарантия 3 года', price: 'включено' },
                    ].map((item) => (
                      <div key={item.label} className="flex justify-between items-center py-2.5 border-b border-white/5">
                        <span className="text-white/70 text-sm">{item.label}</span>
                        <span className={`text-sm font-semibold ${item.price === 'включено' ? 'text-[#2ecc71]' : 'text-white'}`}>
                          {item.price}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center p-4 rounded-xl bg-[#2ecc71]/15 border border-[#2ecc71]/30">
                    <span className="text-white font-bold">Итого по договору</span>
                    <span className="text-[#2ecc71] font-black text-xl">113 500 ₽</span>
                  </div>

                  <p className="text-white/40 text-xs mt-3 text-center">
                    Цена зафиксирована. Не изменится после замера.
                  </p>
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 bg-white rounded-xl shadow-xl px-4 py-3"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#2ecc71]/15 flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M20 6L9 17l-5-5" stroke="#2ecc71" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-[#0f2c4a] font-bold text-xs">Смета утверждена</div>
                    <div className="text-slate-400 text-xs">2 мин. назад</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-xl px-4 py-3"
              >
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-1.5">
                    {['#0f2c4a', '#2ecc71', '#64748b'].map((color, i) => (
                      <div
                        key={i}
                        className="w-6 h-6 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                        style={{ backgroundColor: color }}
                      >
                        {['Е', 'А', 'С'][i]}
                      </div>
                    ))}
                  </div>
                  <div>
                    <div className="text-[#0f2c4a] font-bold text-xs">Бригада свободна</div>
                    <div className="text-[#2ecc71] text-xs font-medium">Выезд сегодня</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 60L1440 60L1440 20C1200 60 960 0 720 20C480 40 240 0 0 20L0 60Z" fill="white"/>
        </svg>
      </div>
    </section>
  )
}
