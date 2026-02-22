import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Send, CheckCircle, MapPin, Phone, ArrowRight, Shield } from 'lucide-react'

const districts = [
  'Гатчинский р-н',
  'Всеволожский р-н',
  'Выборгский р-н (Левашово)',
  'Ломоносовский р-н',
  'Кировский р-н',
  'Тосненский р-н',
  'Другой район',
]

export default function ContactForm() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    district: '',
    comment: '',
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    // Simulate async submission
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1200)
  }

  const isValid = form.name.trim() && form.phone.trim() && form.district

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#0f2c4a] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
        <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full bg-[#2ecc71]/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#1a4068] blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: Copy */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <span className="inline-block text-[#2ecc71] text-sm font-semibold uppercase tracking-widest mb-4">
              Бесплатный выезд инженера
            </span>
            <h2 className="text-3xl lg:text-4xl font-black text-white leading-tight mb-5">
              Запишитесь на бесплатный выезд инженера в ваш район ЛО.
            </h2>
            <p className="text-white/65 text-lg leading-relaxed mb-8">
              Составим окончательную смету, которая не изменится. Никаких обязательств.
            </p>

            {/* What happens next */}
            <div className="space-y-4 mb-8">
              {[
                { step: '01', text: 'Инженер перезвонит в течение 2 часов' },
                { step: '02', text: 'Согласуем удобное время выезда' },
                { step: '03', text: 'Замер и фиксированная смета на руки' },
              ].map((item) => (
                <div key={item.step} className="flex items-center gap-4">
                  <div className="w-9 h-9 rounded-xl bg-[#2ecc71]/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-[#2ecc71] font-black text-sm">{item.step}</span>
                  </div>
                  <span className="text-white/75 text-sm">{item.text}</span>
                </div>
              ))}
            </div>

            {/* Contact info */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+78123330000"
                className="flex items-center gap-3 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 transition-colors group"
              >
                <div className="w-9 h-9 rounded-lg bg-[#2ecc71]/20 flex items-center justify-center">
                  <Phone size={16} className="text-[#2ecc71]" />
                </div>
                <div>
                  <div className="text-white/50 text-xs">Звонок</div>
                  <div className="text-white font-semibold text-sm">+7 (812) 333-00-00</div>
                </div>
              </a>
              <a
                href="https://t.me/septicspb"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 transition-colors group"
              >
                <div className="w-9 h-9 rounded-lg bg-[#2ecc71]/20 flex items-center justify-center">
                  <Send size={16} className="text-[#2ecc71]" />
                </div>
                <div>
                  <div className="text-white/50 text-xs">Telegram</div>
                  <div className="text-white font-semibold text-sm">@septicspb</div>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          >
            <div className="bg-white rounded-2xl p-7 shadow-2xl">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                      Ваше имя
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Иван Петров"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-[#0f2c4a] text-sm font-medium placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-[#2ecc71] focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                      Телефон
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+7 (___) ___-__-__"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-[#0f2c4a] text-sm font-medium placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-[#2ecc71] focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                      <MapPin size={11} className="inline mr-1" />
                      Район Ленобласти
                    </label>
                    <select
                      name="district"
                      value={form.district}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-[#0f2c4a] text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#2ecc71] focus:border-transparent transition-all bg-white appearance-none"
                    >
                      <option value="" disabled>Выберите район</option>
                      {districts.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                      Комментарий <span className="text-slate-300 font-normal normal-case">(необязательно)</span>
                    </label>
                    <textarea
                      name="comment"
                      value={form.comment}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Тип грунта, количество жильцов, особые пожелания..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-[#0f2c4a] text-sm font-medium placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-[#2ecc71] focus:border-transparent transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={!isValid || loading}
                    className="w-full flex items-center justify-center gap-2.5 py-4 rounded-xl bg-[#2ecc71] hover:bg-[#27ae60] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-base transition-all duration-200 shadow-lg shadow-[#2ecc71]/20 hover:shadow-[#2ecc71]/30 hover:-translate-y-0.5 group"
                  >
                    {loading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Отправляем...
                      </>
                    ) : (
                      <>
                        Записаться на бесплатный выезд
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>

                  <p className="text-center text-slate-400 text-xs flex items-center justify-center gap-1.5">
                    <Shield size={11} />
                    Никакого спама. Данные не передаются третьим лицам.
                  </p>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, type: 'spring' }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 rounded-full bg-[#2ecc71]/15 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={32} className="text-[#2ecc71]" />
                  </div>
                  <h3 className="text-[#0f2c4a] font-black text-xl mb-2">Заявка принята!</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">
                    Инженер перезвонит вам в течение 2 часов и согласует удобное время выезда.
                  </p>
                  <a
                    href="https://t.me/septicspb"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0f2c4a] text-white font-semibold text-sm hover:bg-[#1a4068] transition-colors"
                  >
                    <Send size={15} />
                    Написать в Telegram
                  </a>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
