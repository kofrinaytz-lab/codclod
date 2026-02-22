import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star, ThumbsUp, MapPin, ChevronLeft, ChevronRight } from 'lucide-react'

const reviews = [
  {
    id: 1,
    name: 'Михаил Иванов',
    initials: 'МИ',
    color: '#0f2c4a',
    rating: 5,
    date: '14 января 2025',
    source: 'Яндекс.Карты',
    location: 'Гатчинский р-н, пос. Сиверский',
    title: 'Цена не изменилась ни на рубль',
    text: 'Долго выбирал между тремя компаниями. Две из них после замера накрутили по 20–30 тысяч «за сложный грунт». Эти ребята сразу сказали, что у нас на участке будет плывун и якорение нужно — и включили это в смету. Итоговая цена совпала с договорной. Монтаж сделали за один день, бригада из трёх человек, всё чисто убрали после работы.',
    tags: ['Фиксированная цена', 'Плывун решён', 'Монтаж 1 день'],
    likes: 12,
  },
  {
    id: 2,
    name: 'Анна Федорова',
    initials: 'АФ',
    color: '#2ecc71',
    rating: 5,
    date: '3 ноября 2024',
    source: 'Яндекс.Карты',
    location: 'Всеволожский р-н, Кудрово',
    title: 'Септик не всплыл — уже плюс',
    text: 'У соседа в прошлом году септик всплыл после паводка — зрелище незабываемое. Когда выбирали компанию, специально спрашивала про якорение. Здесь объяснили схему, показали фото с других объектов, и включили якорение в цену. Прошла весна 2024 — всё на месте. Сергей из сервисной службы отвечает в Telegram быстро, это важно.',
    tags: ['Якорение включено', 'Пережил паводок', 'Сервис в Telegram'],
    likes: 18,
  },
  {
    id: 3,
    name: 'Дмитрий Кузнецов',
    initials: 'ДК',
    color: '#6366f1',
    rating: 5,
    date: '29 августа 2024',
    source: 'Яндекс.Карты',
    location: 'Выборгский р-н, Левашово',
    title: 'Знают геологию Левашово',
    text: 'Участок в Левашово, грунты там — отдельная история: торф, потом глина, потом снова торф. Большинство компаний либо отказывались, либо называли цену «от». Евгений приехал, посмотрел, сразу назвал конкретику. Сказал, что на таком грунте нужен Топас с расширенной аэрационной камерой и обязательное якорение. Всё сделали, запаха нет, работает полтора года.',
    tags: ['Сложный торфяной грунт', 'Левашово', 'Работает 1,5 года'],
    likes: 21,
  },
]

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < count ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}
        />
      ))}
    </div>
  )
}

function ReviewCard({ review, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const [liked, setLiked] = useState(false)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.12, ease: 'easeOut' }}
      className="bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-lg transition-all duration-300 flex flex-col"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
            style={{ backgroundColor: review.color }}
          >
            {review.initials}
          </div>
          <div>
            <div className="font-bold text-[#0f2c4a] text-sm">{review.name}</div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <MapPin size={11} className="text-slate-400" />
              <span className="text-xs text-slate-400">{review.location}</span>
            </div>
          </div>
        </div>
        {/* Yandex badge */}
        <div className="flex flex-col items-end gap-1 flex-shrink-0">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-100">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="#fbbf24"/>
            </svg>
            <span className="text-amber-700 text-xs font-semibold">Яндекс</span>
          </div>
          <span className="text-slate-400 text-xs">{review.date}</span>
        </div>
      </div>

      {/* Stars + Title */}
      <div className="mb-3">
        <StarRating count={review.rating} />
        <h4 className="font-bold text-[#0f2c4a] mt-2 text-base">{review.title}</h4>
      </div>

      {/* Review text */}
      <p className="text-slate-500 text-sm leading-relaxed flex-1 mb-4">{review.text}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {review.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2.5 py-1 rounded-full font-medium"
            style={{
              backgroundColor: review.color + '10',
              color: review.color,
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Like button */}
      <div className="border-t border-slate-50 pt-3 flex items-center justify-between">
        <button
          onClick={() => setLiked(!liked)}
          className={`flex items-center gap-2 text-xs font-medium transition-colors ${
            liked ? 'text-[#0f2c4a]' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <ThumbsUp
            size={13}
            className={liked ? 'fill-[#0f2c4a]' : ''}
          />
          Полезный отзыв · {review.likes + (liked ? 1 : 0)}
        </button>
        <span className="text-xs text-slate-300">Проверенный отзыв</span>
      </div>
    </motion.div>
  )
}

export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-[#2ecc71] text-sm font-semibold uppercase tracking-widest mb-3">
            Что говорят клиенты
          </p>
          <h2 className="text-3xl lg:text-4xl font-black text-[#0f2c4a] leading-tight mb-4">
            Отзывы с Яндекс.Карт
          </h2>

          {/* Overall rating */}
          <div className="inline-flex items-center gap-4 px-6 py-3.5 rounded-2xl bg-[#f8fafc] border border-slate-100 mt-2">
            <div className="text-center">
              <div className="text-4xl font-black text-[#0f2c4a]">4.9</div>
              <StarRating count={5} />
              <div className="text-xs text-slate-400 mt-1">из 5</div>
            </div>
            <div className="w-px h-12 bg-slate-100" />
            <div className="text-left">
              <div className="text-sm font-semibold text-[#0f2c4a]">87 отзывов</div>
              <div className="text-xs text-slate-400 mt-0.5">на Яндекс.Картах</div>
              <div className="flex items-center gap-1 mt-1.5">
                <div className="w-4 h-4 rounded bg-amber-50 flex items-center justify-center">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="#fbbf24">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
                  </svg>
                </div>
                <span className="text-xs text-amber-700 font-medium">Яндекс.Карты</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Reviews grid */}
        <div className="grid md:grid-cols-3 gap-5">
          {reviews.map((review, i) => (
            <ReviewCard key={review.id} review={review} index={i} />
          ))}
        </div>

        {/* CTA to more reviews */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-10"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-[#0f2c4a] transition-colors font-medium"
          >
            Все 87 отзывов на Яндекс.Картах
            <ChevronRight size={15} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
