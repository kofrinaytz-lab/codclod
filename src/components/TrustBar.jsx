import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { BadgeCheck, MapPin, Headphones } from 'lucide-react'

const cards = [
  {
    icon: BadgeCheck,
    color: '#2ecc71',
    bgColor: 'bg-[#2ecc71]/10',
    title: '0 рублей доплаты',
    desc: 'Цена в договоре не меняется после замера, даже если наткнёмся на плывун.',
    tag: 'Гарантия цены',
  },
  {
    icon: MapPin,
    color: '#0f2c4a',
    bgColor: 'bg-[#0f2c4a]/10',
    title: 'Знаем геологию ЛО',
    desc: 'Индивидуальные решения для Левашово, Гатчины и Всеволожска. 8 лет полевых данных.',
    tag: 'Местная экспертиза',
  },
  {
    icon: Headphones,
    color: '#6366f1',
    bgColor: 'bg-[#6366f1]/10',
    title: 'Реакция 24 часа',
    desc: 'Собственная сервисная служба. Консультации по видео или телефону в любой день.',
    tag: 'Постпродажный сервис',
  },
]

function TrustCard({ card, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const Icon = card.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.12, ease: 'easeOut' }}
      className="group relative bg-white rounded-2xl p-7 border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
    >
      <div className="flex items-start gap-5">
        <div
          className={`w-12 h-12 rounded-xl ${card.bgColor} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}
        >
          <Icon size={22} style={{ color: card.color }} strokeWidth={2} />
        </div>
        <div className="flex-1 min-w-0">
          <span
            className="inline-block text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full mb-3"
            style={{
              backgroundColor: `${card.color}15`,
              color: card.color,
            }}
          >
            {card.tag}
          </span>
          <h3 className="text-[#0f2c4a] font-bold text-xl mb-2 leading-tight">{card.title}</h3>
          <p className="text-slate-500 text-sm leading-relaxed">{card.desc}</p>
        </div>
      </div>

      {/* Hover accent line */}
      <div
        className="absolute bottom-0 left-7 right-7 h-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ backgroundColor: card.color }}
      />
    </motion.div>
  )
}

export default function TrustBar() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section className="py-16 lg:py-20 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-[#2ecc71] text-sm font-semibold uppercase tracking-widest mb-3">
            Почему выбирают нас
          </p>
          <h2 className="text-3xl lg:text-4xl font-black text-[#0f2c4a] leading-tight">
            Три причины, которые решают
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {cards.map((card, i) => (
            <TrustCard key={card.title} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
