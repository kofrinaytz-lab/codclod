import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Send, Award, Droplets, Users } from 'lucide-react'

const team = [
  {
    name: 'Евгений Ларин',
    role: 'Ведущий инженер-гидрогеолог',
    experience: '11 лет',
    initials: 'ЕЛ',
    color: '#0f2c4a',
    lightColor: '#0f2c4a15',
    specialization: 'Высокий УГВ и плывуны',
    icon: Droplets,
    facts: [
      'Спроектировал 140+ систем в зонах с высоким УГВ',
      'Работал с плывунами в Левашово и Агалатово',
      'Автор схемы якорения для торфяных грунтов ЛО',
    ],
    regions: ['Левашово', 'Агалатово', 'Парголово'],
    telegram: 'evgeny_septic',
  },
  {
    name: 'Алексей Соколов',
    role: 'Старший монтажник',
    experience: '9 лет',
    initials: 'АС',
    color: '#2ecc71',
    lightColor: '#2ecc7115',
    specialization: 'Монтаж «под ключ»',
    icon: Award,
    facts: [
      'Сдал 200+ объектов без единой переделки',
      'Специализация — сложные участки с уклоном рельефа',
      'Все работы выполняет только штатная бригада',
    ],
    regions: ['Гатчина', 'Коммунар', 'Никольское'],
    telegram: 'alexey_montazh',
  },
  {
    name: 'Сергей Петров',
    role: 'Инженер сервисной службы',
    experience: '7 лет',
    initials: 'СП',
    color: '#6366f1',
    lightColor: '#6366f115',
    specialization: 'ТО и аварийный выезд',
    icon: Users,
    facts: [
      'Обслуживает 120 объектов в зоне Всеволожского района',
      'Среднее время реакции на аварию — 4 часа',
      'Ведёт Telegram-группу по эксплуатации для клиентов',
    ],
    regions: ['Всеволожск', 'Мурино', 'Кудрово'],
    telegram: 'sergey_service',
  },
]

function TeamCard({ member, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const Icon = member.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: 'easeOut' }}
      className="group bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      {/* Top bar */}
      <div
        className="h-1.5 w-full"
        style={{ backgroundColor: member.color }}
      />

      <div className="p-7">
        {/* Avatar + info */}
        <div className="flex items-start gap-4 mb-6">
          <div className="relative flex-shrink-0">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg"
              style={{ backgroundColor: member.color }}
            >
              {member.initials}
            </div>
            <div
              className="absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: member.lightColor }}
            >
              <Icon size={14} style={{ color: member.color }} />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-black text-[#0f2c4a] text-lg leading-tight">{member.name}</h3>
            <p className="text-slate-400 text-sm mt-0.5">{member.role}</p>
            <div className="flex items-center gap-2 mt-2">
              <span
                className="text-xs font-semibold px-2.5 py-1 rounded-full"
                style={{ backgroundColor: member.lightColor, color: member.color }}
              >
                {member.experience} опыта
              </span>
              <span className="text-xs text-slate-400 font-medium">{member.specialization}</span>
            </div>
          </div>
        </div>

        {/* Facts */}
        <ul className="space-y-2.5 mb-5">
          {member.facts.map((fact, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-slate-600">
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{ backgroundColor: member.lightColor }}
              >
                <svg width="8" height="8" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6l3 3 5-5" stroke={member.color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              {fact}
            </li>
          ))}
        </ul>

        {/* Regions */}
        <div className="mb-5">
          <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-2">Зона работ</p>
          <div className="flex flex-wrap gap-1.5">
            {member.regions.map((region) => (
              <span
                key={region}
                className="text-xs px-2.5 py-1 rounded-full bg-slate-50 text-slate-600 border border-slate-100 font-medium"
              >
                {region}
              </span>
            ))}
          </div>
        </div>

        {/* Telegram CTA */}
        <a
          href={`https://t.me/${member.telegram}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-white font-semibold text-sm transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5 group"
          style={{ backgroundColor: member.color }}
        >
          <Send size={15} />
          Написать {member.name.split(' ')[0]}
        </a>
      </div>
    </motion.div>
  )
}

export default function Team() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="team" className="py-20 lg:py-28 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-[#2ecc71] text-sm font-semibold uppercase tracking-widest mb-3">
            Кто делает работу
          </p>
          <h2 className="text-3xl lg:text-4xl font-black text-[#0f2c4a] leading-tight mb-4">
            Штатные специалисты. Не субподряд.
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-base">
            Только собственные бригады. Каждый инженер несёт личную ответственность за свой объект.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {team.map((member, i) => (
            <TeamCard key={member.name} member={member} index={i} />
          ))}
        </div>

        {/* Disclaimer banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-10 bg-[#0f2c4a] rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left"
        >
          <div className="w-12 h-12 rounded-xl bg-[#2ecc71]/20 flex items-center justify-center flex-shrink-0">
            <Users size={22} className="text-[#2ecc71]" />
          </div>
          <div className="flex-1">
            <p className="text-white font-bold">Никакого субподряда</p>
            <p className="text-white/60 text-sm mt-0.5">
              Все монтажники — штатные сотрудники, работают по трудовым договорам.
              Мы несём ответственность за каждое действие на объекте.
            </p>
          </div>
          <a
            href="#contact"
            className="flex-shrink-0 px-5 py-2.5 rounded-xl bg-[#2ecc71] hover:bg-[#27ae60] text-white font-semibold text-sm transition-colors whitespace-nowrap"
          >
            Записаться на выезд
          </a>
        </motion.div>
      </div>
    </section>
  )
}
