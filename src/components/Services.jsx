import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Search, Wrench, LifeBuoy, ChevronRight, ArrowRight } from 'lucide-react'

const services = [
  {
    id: 'selection',
    icon: Search,
    accentColor: '#2ecc71',
    bgColor: 'bg-[#2ecc71]',
    number: '01',
    title: 'Подбор системы',
    subtitle: 'Точный расчёт под ваш участок',
    shortDesc: 'Под количество жильцов и залповый сброс. Экономия до 15 000 руб. на обслуживании.',
    fullDesc: [
      'Анализируем залповый сброс — рассчитываем пиковые нагрузки, чтобы не переплачивать за избыточный объём.',
      'Подбираем модель под фактическое число постоянных жильцов, не «по норме».',
      'Учитываем грунт и УГВ вашего конкретного участка по базе геологических замеров ЛО.',
      'Правильный выбор экономит 10 000–15 000 ₽ в год на обслуживании.',
    ],
    features: ['Расчёт залпового сброса', 'Геологический анализ', 'Сравнение 5+ моделей', 'Смета без скрытых позиций'],
    badge: 'Экономия до 15 000 ₽/год',
  },
  {
    id: 'installation',
    icon: Wrench,
    accentColor: '#0f2c4a',
    bgColor: 'bg-[#0f2c4a]',
    number: '02',
    title: 'Монтаж «Анти-запах»',
    subtitle: 'Лазерная выверка уклона',
    shortDesc: 'Монтаж с фановым стояком. Лазерная выверка уклона. Сдача объекта за один день.',
    fullDesc: [
      'Устанавливаем фановый стояк — исключаем обратный ток газов и запах в доме навсегда.',
      'Лазерный нивелир при прокладке труб: уклон ±1 мм/пм — вода идёт самотёком без застоев.',
      'Якорение при высоком УГВ включено в договорную цену — не будет «всплытия».',
      'Полный цикл за 1 рабочий день: земляные работы, монтаж, засыпка, опрессовка.',
    ],
    features: ['Фановый стояк в комплекте', 'Лазерный контроль уклона', 'Якорение включено', 'Сдача объекта за 1 день'],
    badge: 'Монтаж за 1 день',
  },
  {
    id: 'support',
    icon: LifeBuoy,
    accentColor: '#6366f1',
    bgColor: 'bg-[#6366f1]',
    number: '03',
    title: 'Сопровождение',
    subtitle: 'Пожизненная поддержка',
    shortDesc: 'Обучение правилам эксплуатации. Пожизненная поддержка в Telegram.',
    fullDesc: [
      'После сдачи объекта проводим 30-минутный инструктаж по эксплуатации — что лить, что нельзя, как читать показатели.',
      'Пожизненный Telegram-чат с вашим инженером — ответ в течение 2 часов.',
      'Договор на ТО: выезд 2 раза в год, приоритетная очередь, скидка 15% на запчасти.',
      'Аварийный выезд в течение 24 часов по всей зоне обслуживания ЛО.',
    ],
    features: ['Инструктаж при сдаче', 'Telegram-поддержка', 'ТО 2 раза в год', 'Аварийный выезд 24ч'],
    badge: 'Поддержка навсегда',
  },
]

function ServiceCard({ service, isActive, onClick, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const Icon = service.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 25 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.1, ease: 'easeOut' }}
      onClick={onClick}
      className={`cursor-pointer rounded-2xl border-2 transition-all duration-300 overflow-hidden ${
        isActive
          ? 'border-transparent shadow-2xl scale-[1.02]'
          : 'border-slate-100 bg-white hover:border-slate-200 hover:shadow-md'
      }`}
      style={isActive ? { borderColor: service.accentColor + '30' } : {}}
    >
      {/* Card header */}
      <div
        className={`p-6 ${isActive ? service.bgColor : 'bg-white'} transition-colors duration-300`}
      >
        <div className="flex items-start justify-between mb-4">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 ${
              isActive ? 'bg-white/20' : 'bg-slate-100'
            }`}
          >
            <Icon
              size={22}
              strokeWidth={2}
              style={{ color: isActive ? 'white' : service.accentColor }}
            />
          </div>
          <span
            className={`text-4xl font-black leading-none transition-colors duration-300 ${
              isActive ? 'text-white/20' : 'text-slate-100'
            }`}
          >
            {service.number}
          </span>
        </div>

        <span
          className={`inline-block text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full mb-3 transition-colors duration-300 ${
            isActive ? 'bg-white/20 text-white' : 'text-slate-400 bg-slate-100'
          }`}
        >
          {service.badge}
        </span>

        <h3
          className={`font-black text-xl leading-tight mb-1 transition-colors duration-300 ${
            isActive ? 'text-white' : 'text-[#0f2c4a]'
          }`}
        >
          {service.title}
        </h3>
        <p
          className={`text-sm transition-colors duration-300 ${
            isActive ? 'text-white/70' : 'text-slate-400'
          }`}
        >
          {service.subtitle}
        </p>
      </div>

      {/* Short desc always visible */}
      <div className="px-6 py-4 bg-white">
        <p className="text-slate-500 text-sm leading-relaxed">{service.shortDesc}</p>
        <div
          className="flex items-center gap-1.5 mt-3 text-sm font-semibold transition-colors duration-200"
          style={{ color: service.accentColor }}
        >
          {isActive ? 'Скрыть детали' : 'Подробнее'}
          <ChevronRight
            size={15}
            className={`transition-transform duration-300 ${isActive ? 'rotate-90' : ''}`}
          />
        </div>
      </div>

      {/* Expanded details */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 bg-white border-t border-slate-50">
              <ul className="space-y-2.5 my-4">
                {service.fullDesc.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <div
                      className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                      style={{ backgroundColor: service.accentColor }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-2 gap-2 mt-4">
                {service.features.map((feat) => (
                  <div
                    key={feat}
                    className="flex items-center gap-2 text-xs text-slate-600 py-2 px-3 rounded-lg bg-slate-50"
                  >
                    <div
                      className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: service.accentColor + '20' }}
                    >
                      <svg width="8" height="8" viewBox="0 0 12 12" fill="none">
                        <path d="M2 6l3 3 5-5" stroke={service.accentColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    {feat}
                  </div>
                ))}
              </div>
              <a
                href="#contact"
                className="mt-5 w-full flex items-center justify-center gap-2 py-3 rounded-xl text-white font-semibold text-sm transition-all duration-200 hover:opacity-90"
                style={{ backgroundColor: service.accentColor }}
              >
                Заказать {service.title.toLowerCase()}
                <ArrowRight size={15} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Services() {
  const [activeId, setActiveId] = useState('installation')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="services" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-[#2ecc71] text-sm font-semibold uppercase tracking-widest mb-3">
            Что мы делаем
          </p>
          <h2 className="text-3xl lg:text-4xl font-black text-[#0f2c4a] leading-tight mb-4">
            Услуги без лишних слов
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto">
            Нажмите на карточку — раскроем конкретику по каждому этапу.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <ServiceCard
              key={service.id}
              service={service}
              isActive={activeId === service.id}
              onClick={() => setActiveId(activeId === service.id ? null : service.id)}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
