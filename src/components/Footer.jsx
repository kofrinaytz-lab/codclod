import { Send, Phone, MapPin, ExternalLink } from 'lucide-react'

const footerLinks = {
  services: [
    { label: 'Подбор системы', href: '#services' },
    { label: 'Монтаж септика', href: '#services' },
    { label: 'Сервисное обслуживание', href: '#services' },
    { label: 'Аварийный выезд', href: '#contact' },
  ],
  regions: [
    { label: 'Гатчинский р-н', href: '#contact' },
    { label: 'Всеволожский р-н', href: '#contact' },
    { label: 'Левашово', href: '#contact' },
    { label: 'Выборгский р-н', href: '#contact' },
    { label: 'Тосненский р-н', href: '#contact' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-[#091d30] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-[#0f2c4a] border border-white/10 flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-[#2ecc71]" />
              </div>
              <div>
                <div className="font-bold text-lg leading-none">СептикСПб</div>
                <div className="text-white/40 text-xs mt-0.5">Ленобласть и СПб</div>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-5">
              Автономные канализации под ключ. Фиксированная цена. Монтаж за день.
            </p>
            <div className="flex gap-2">
              <a
                href="https://t.me/septicspb"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#2ecc71] flex items-center justify-center transition-colors"
                aria-label="Telegram"
              >
                <Send size={15} />
              </a>
              <a
                href="tel:+78123330000"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#2ecc71] flex items-center justify-center transition-colors"
                aria-label="Телефон"
              >
                <Phone size={15} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-white/40 mb-4">
              Услуги
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/60 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Regions */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-white/40 mb-4">
              Районы
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.regions.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/60 text-sm hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    <MapPin size={11} className="text-white/30" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-white/40 mb-4">
              Контакты
            </h4>
            <div className="space-y-3">
              <a
                href="tel:+78123330000"
                className="flex items-center gap-2.5 text-white/70 hover:text-white transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#2ecc71]/20 transition-colors">
                  <Phone size={13} className="text-white/50 group-hover:text-[#2ecc71]" />
                </div>
                <div>
                  <div className="text-xs text-white/40">Телефон</div>
                  <div className="text-sm font-medium">+7 (812) 333-00-00</div>
                </div>
              </a>
              <a
                href="https://t.me/septicspb"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-white/70 hover:text-white transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#2ecc71]/20 transition-colors">
                  <Send size={13} className="text-white/50 group-hover:text-[#2ecc71]" />
                </div>
                <div>
                  <div className="text-xs text-white/40">Telegram</div>
                  <div className="text-sm font-medium">@septicspb</div>
                </div>
              </a>
              <div className="flex items-start gap-2.5 text-white/50">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin size={13} className="text-white/40" />
                </div>
                <div>
                  <div className="text-xs text-white/40">Офис</div>
                  <div className="text-sm">Санкт-Петербург,<br />Левашово</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-7 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs">
            © 2025 СептикСПб. Все права защищены.
          </p>
          <p className="text-white/30 text-xs">
            Работаем по всей Ленобласти: Гатчина, Всеволожск, Левашово и ещё 40+ направлений.
          </p>
        </div>
      </div>
    </footer>
  )
}
