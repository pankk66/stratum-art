"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const NAV = [
  { label: "МАНИФЕСТ", href: "#manifest", id: "01" },
  { label: "НАЧАЛО", href: "#early", id: "02" },
  { label: "ПЕРЕХОД", href: "#transition", id: "03" },
  { label: "НОВЫЙ СТИЛЬ", href: "#new", id: "04" },
  { label: "КОТ БОСХ", href: "#bosch", id: "05" },
  { label: "КОНТАКТЫ", href: "#contact", id: "06" },
];

// 1. НАЧАЛО (Ранние работы)
const EARLY_GALLERY = [
  { id: 1, src: "/images/old-1.jpg", title: "Музыка врага народа", desc: "Ранние работы. 2024" },
  { id: 2, src: "/images/old-2.jpg", title: "Витебск. Слой истории", desc: "Ранние работы. 2024" },
  { id: 3, src: "/images/old-3.jpg", title: "Архив несуществующих улиц", desc: "Ранние работы. 2024" },
  { id: 4, src: "/images/old-4.jpg", title: "Красное", desc: "Ранние работы. 2024" },
  { id: 5, src: "/images/old-5.jpg", title: "Слой Х", desc: "Ранние работы. 2024" },
  { id: 6, src: "/images/old-6.jpg", title: "Начало", desc: "Ранние работы. 2024" },
  // НОВЫЕ ТРИ КАРТИНЫ:
  { id: 7, src: "/images/old-7.jpg", title: "МГолубая бездна", desc: "Ранние работы. 2024" },
  { id: 8, src: "/images/old-8.jpg", title: "Ночные огни", desc: "Ранние работы. 2024" },
  { id: 9, src: "/images/old-9.jpg", title: "Архивы памяти", desc: "Ранние работы. 2024" },
  { id: 10, src: "/images/old-10.jpg", title: "Память", desc: "Ранние работы. 2024" },
];

// 2. ПЕРЕХОДНЫЙ ПЕРИОД
const TRANSITION_GALLERY = [
  { id: 1, src: "/images/post-1.jpg", title: "Палитра пустыни", desc: "Импасто. 2025" },
  { id: 2, src: "/images/post-2.jpg", title: "Вихрь. Слой стихии", desc: "Импасто. 2025" },
  { id: 3, src: "/images/post-3.jpg", title: "Город на разломе", desc: "Импасто. 2025" },
  { id: 4, src: "/images/post-4.jpg", title: "Слои времени", desc: "Переходный период. 2025" },
  { id: 5, src: "/images/post-5.jpg", title: "Рождение звезды", desc: "Переходный период. 2025" },
  { id: 6, src: "/images/post-6.jpg", title: "Красная планета", desc: "Переходный период. 2025" },
  { id: 7, src: "/images/post-7.jpg", title: "Апокалипсис", desc: "Переходный период. 2025" },
  { id: 8, src: "/images/post-8.jpg", title: "Утро старой улицы", desc: "Переходный период. 2025" },
  { id: 9, src: "/images/post-9.jpg", title: "Слой под кожей", desc: "Переходный период. 2025" },
  { id: 10, src: "/images/post-10.jpg", title: "Коза", desc: "Ч/Б импасто. 2025" },
];

// 3. НОВЫЕ РАБОТЫ (Сграффито)
const NEW_GALLERY = [
  { id: 1, src: "/images/new-1.jpg", title: "Морская соль", desc: "Портрет. 2026" },
  { id: 2, src: "/images/new-2.jpg", title: "Ночной фонарь на лодке", desc: "Пейзаж. 2026" },
  { id: 3, src: "/images/new-3.jpg", title: "Зазеркалье", desc: "Пейзаж. 2026" },
  { id: 4, src: "/images/new-4.jpg", title: "Парус", desc: "Марина. 2026" },
  { id: 5, src: "/images/new-5.jpg", title: "Осень золотая", desc: "Пейзаж. 2026" },
  { id: 6, src: "/images/new-6.jpg", title: "Путь к победе", desc: "Портрет. 2026" },
  { id: 7, src: "/images/new-7.jpg", title: "Апрель", desc: "Пейзаж. 2026" },
  { id: 8, src: "/images/new-8.jpg", title: "Девушка в лимонном платье", desc: "Портрет. 2026" },
  { id: 9, src: "/images/new-9.jpg", title: "Вечерний ливень", desc: "Городской пейзаж. 2026" },
  { id: 10, src: "/images/new-10.jpg", title: "На пляже", desc: "Марина. 2026" },
];

export default function Home() {
  const logoRef = useRef<HTMLDivElement>(null);
  const [selectedArt, setSelectedArt] = useState<any | null>(null);// Храним уникальный ключ (src), чтобы избежать конфликтов ID

  useEffect(() => {
    if (!logoRef.current) return;
    gsap.from(logoRef.current, { y: -20, opacity: 0, duration: 1, ease: "power2.out" });

    const cursor = document.getElementById("custom-cursor");
    const moveCursor = (e: MouseEvent) => {
      if (cursor) {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
      }
    };
    if (window.matchMedia("(pointer: fine)").matches) {
      window.addEventListener("mousemove", moveCursor);
    } else {
      if (cursor) cursor.style.display = "none";
      document.body.classList.remove("cursor-none");
    }
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (href === "#manifest") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      const headerOffset = 100;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  // Компонент карточки, чтобы не дублировать код
  const ArtCard = ({ art }: { art: any }) => {
    const isSelected = selectedArt === art.src;
    return (
      <div
        onClick={() => setSelectedArt(isSelected ? null : art)}
        className={`relative cursor-pointer transition-all duration-500 ease-in-out border bg-black
          ${isSelected 
           ? 'z-10 border-white grayscale-0' 
           : 'z-10 border-gray-800 grayscale hover:grayscale-0 hover:scale-105'
}
        `}
      >
        <div className="aspect-[3/4] relative overflow-hidden w-full h-full">
          <Image src={art.src} alt={art.title} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
        </div>
        <div className={`absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black via-black/80 to-transparent transition-opacity duration-300 ${isSelected ? 'opacity-100' : 'opacity-0'}`}>
          <h3 className="text-sm md:text-lg font-bold text-white leading-tight">{art.title}</h3>
          <p className="text-gray-400 text-xs">{art.desc}</p>
        </div>
      </div>
    );
  };

  return (
    <main className={`min-h-screen bg-black text-white font-mono overflow-x-hidden ${selectedArt ? 'md:cursor-auto' : 'md:cursor-none'}`}>
      
      {/* Курсор */}
      <div
        id="custom-cursor"
        className="hidden md:block fixed w-8 h-8 pointer-events-none z-[100] transform -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
        style={{
          backgroundImage: "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"white\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 10l7.5-7.5a2.12 2.12 0 0 0-3-3L11 7\"/><path d=\"M11 7l6 6\"/><path d=\"M11 7L3 15\"/><path d=\"M3 15v6h6\"/><path d=\"M9 21l-6-6\"/></svg>')",
          backgroundSize: "contain", backgroundRepeat: "no-repeat",
        }}
      />

      {/* ХЕДЕР */}
      <header className="fixed left-0 top-0 z-40 w-full px-6 py-4 md:px-12 md:py-6 bg-black/90 backdrop-blur-sm border-b border-gray-800">
        <div className="mx-auto flex w-full max-w-[1600px] items-start justify-between">
          <div ref={logoRef} className="flex flex-col leading-none">
            <a href="/" className="glitch-text font-display text-2xl font-black tracking-tighter text-white md:text-3xl" data-text="STRATUM">
              STRATUM
            </a>
            <span className="font-accent text-[10px] tracking-[0.4em] text-yellow-600 md:text-xs mt-1">
              ART / SCHICHT
            </span>
          </div>
          <nav className="hidden flex-col items-end gap-1 md:flex">
            {NAV.map((item) => (
              <a key={item.id} href={item.href} onClick={(e) => handleScroll(e, item.href)} className="glitch-text group flex items-baseline justify-end gap-3 font-display text-lg md:text-xl font-black uppercase tracking-wider text-white transition-colors hover:text-lime-400" data-text={item.label}>
                <span className="font-accent text-xs text-yellow-600 group-hover:text-lime-400 transition-colors">{item.id}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
        </div>
      </header>

      <div className="pt-32 md:pt-40">
        
        {/* ГЛАВНЫЙ ЭКРАН */}
        <section id="manifest" className="relative min-h-screen flex flex-col md:flex-row items-center justify-between px-6 md:px-20 lg:px-32 pt-10 pb-20">
          <div className="w-full md:w-1/2 z-10 mb-10 md:mb-0">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-none mb-6 glitch-text" data-text="STRATUM ART">STRATUM ART</h1>
            <p className="text-xl md:text-2xl lg:text-3xl leading-snug">Я пишу не картины. Я пишу слои.<br /><span className="text-gray-400">Смотри ближе — там всегда есть ещё один слой.</span></p>
          </div>
          <div className="w-full md:w-[45%] h-[50vh] md:h-[60vh] relative overflow-hidden border border-gray-700">
             <Image src="/images/ark-portrait.jpg" alt="Ark Veresov" fill sizes="(max-width: 768px) 100vw, 45vw" loading="eager" className="object-cover object-top" />
          </div>
        </section>

        {/* БЕГУЩАЯ СТРОКА */}
        <div className="w-full overflow-hidden whitespace-nowrap bg-gray-900 py-2 text-xs md:text-sm tracking-widest text-gray-400 uppercase border-y border-gray-800">
          ARK VERESOV · STRATUM ART · ARK VERESOV · STRATUM ART · ARK VERESOV · STRATUM ART ·
        </div>

        {/* МАНИФЕСТ */}
        <section className="px-6 md:px-20 lg:px-32 py-20 md:py-32 border-b border-gray-800 bg-[#080808]">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-5xl font-bold mb-8">Манифест: Слой среза</h2>
            <div className="text-lg md:text-xl text-gray-300 leading-relaxed space-y-6">
              <p>Раньше я вдавливал в краску историю — газеты, документы, чужие голоса. Теперь я ее срезаю.</p>
              <p><strong>Сграффито</strong> — это не просто техника. Это хирургия. Я наношу десятки слоев краски, а затем мастихином вскрываю их, обнажая то, что скрыто под верхним слоем.</p>
              <p className="text-white font-bold">Смотрите на срезы. Там всегда есть еще один слой.</p>
            </div>
          </div>
        </section>

        {/* 1. НАЧАЛО */}
        <section id="early" className="px-6 md:px-20 lg:px-32 py-16 md:py-24 border-b border-gray-800">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">02 НАЧАЛО</h2>
          <p className="text-gray-400 mb-12 uppercase tracking-wider text-sm">РАННИЕ РАБОТЫ // Первые слои</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 relative">
            {EARLY_GALLERY.map((art) => <ArtCard key={art.id} art={art} />)}
          </div>
        </section>

        {/* 2. ПЕРЕХОДНЫЙ ПЕРИОД */}
        <section id="transition" className="px-6 md:px-20 lg:px-32 py-16 md:py-24 border-b border-gray-800 bg-[#050505]">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">03 ПЕРЕХОДНЫЙ ПЕРИОД</h2>
          <p className="text-gray-400 mb-12 uppercase tracking-wider text-sm">ПОИСК ФОРМЫ // Импасто и эксперименты</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 relative">
            {TRANSITION_GALLERY.map((art) => <ArtCard key={art.id} art={art} />)}
          </div>
        </section>

        {/* 3. НОВЫЙ СТИЛЬ */}
        <section id="new" className="px-6 md:px-20 lg:px-32 py-16 md:py-24 border-b border-gray-800">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">04 НОВЫЙ СТИЛЬ</h2>
          <p className="text-gray-400 mb-12 uppercase tracking-wider text-sm">СГРАФФИТО // Актуальные работы</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 relative">
            {NEW_GALLERY.map((art) => <ArtCard key={art.id} art={art} />)}
          </div>
        </section>

        {/* КОТ БОСХ */}
        <section id="bosch" className="px-6 md:px-20 lg:px-32 py-20 md:py-32 border-b border-gray-800 bg-[#050505]">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">05 КОТ БОСХ</h2>
          <p className="text-gray-400 mb-10 uppercase tracking-wider text-sm">Муза</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="aspect-square bg-gray-800 relative overflow-hidden border border-gray-700">
               <Image src="/images/bosch-cat.jpg" alt="Bosch the Cat" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">Босх</h3>
              <p className="text-gray-400 text-lg">Не говорит, но осуждает. Назван в честь Иеронима, потому что тоже смотрит на мир и видит чудовищ.</p>
            </div>
          </div>
        </section>
{/* ПРОЦЕСС (Мастерская, Фактура, ИИ) */}
        <section id="process" className="px-6 md:px-20 lg:px-32 py-20 md:py-32 border-b border-gray-800 bg-[#080808]">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">05 ПРОЦЕСС</h2>
          <p className="text-gray-400 mb-10 uppercase tracking-wider text-sm">СЛОЙ 04 // Метод</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-gray-700 p-4">
              <div className="aspect-square bg-gray-800 mb-4 relative overflow-hidden">
                 <Image src="/images/process-1.jpg" alt="Мастерская" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
              </div>
              <div className="text-center font-bold text-xl mb-2">01 МАСТЕРСКАЯ</div>
            </div>
            <div className="border border-gray-700 p-4">
              <div className="aspect-square bg-gray-800 mb-4 relative overflow-hidden">
                 <Image src="/images/process-2.jpg" alt="Фактура" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
              </div>
              <div className="text-center font-bold text-xl mb-2">02 ФАКТУРА</div>
            </div>
            <div className="border border-gray-700 p-4">
              <div className="aspect-square bg-gray-800 mb-4 relative overflow-hidden">
                 <Image src="/images/process-3.jpg" alt="ИИ Картина" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
              </div>
              <div className="text-center font-bold text-xl mb-2">03 ИИ КАРТИНА</div>
            </div>
          </div>
        </section>
        {/* КОНТАКТЫ и ФУТЕР (оставил как было) */}
        <section id="contact" className="px-6 md:px-20 lg:px-32 py-20 md:py-32 bg-[#050505]">
          <div className="max-w-4xl">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">06 КОНТАКТЫ</h2>
            <p className="text-gray-400 mb-12 uppercase tracking-wider text-sm">Связь</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold mb-4">Давай сделаем слой</h3>
                <p className="text-gray-400 text-lg leading-relaxed mb-8">Открыт к коллаборациям. Если у тебя есть идея или ты хочешь купить картину — напиши.</p>
                <a href="mailto:arkveresov@gmail.com" className="inline-flex items-center gap-3 border border-gray-600 px-8 py-4 font-bold text-white hover:bg-white hover:text-black transition-colors">
                  <span>ARKVERESOV@GMAIL.COM</span>
                </a>
              </div>
              <div className="flex flex-col gap-6">
                <div>
                  <h4 className="text-xs text-gray-500 uppercase tracking-widest mb-4">Где меня найти</h4>
                  <div className="flex flex-col gap-4">
                    <a href="https://instagram.com/arkveresov" target="_blank" rel="noreferrer" className="group flex items-center justify-between border-b border-gray-800 pb-4 hover:border-white transition-colors">
                      <span className="text-lg font-bold group-hover:text-lime-400 transition-colors">Instagram</span>
                      <span className="text-gray-500 group-hover:text-white transition-colors">↗</span>
                    </a>
                    <a href="https://t.me/arkveresov" target="_blank" rel="noreferrer" className="group flex items-center justify-between border-b border-gray-800 pb-4 hover:border-white transition-colors">
                      <span className="text-lg font-bold group-hover:text-lime-400 transition-colors">Telegram</span>
                      <span className="text-gray-500 group-hover:text-white transition-colors">↗</span>
                    </a>
                  </div>
                </div>
                <div>
                  <h4 className="text-xs text-gray-500 uppercase tracking-widest mb-2">Локация</h4>
                  <p className="text-lg text-gray-300">Минск ↔ Берлин</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer className="px-6 md:px-20 lg:px-32 py-12 bg-black text-sm text-gray-500 border-t border-gray-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="flex flex-col gap-2">
            <div className="text-white font-bold text-xl font-display tracking-widest">STRATUM</div>
            <div>© 2026 ARK VERESOV. Все слои защищены.</div>
          </div>
          <div className="text-xs text-gray-600 max-w-[250px]">Персонаж вымышлен. Изображения созданы с помощью AI. Смотрите ближе.</div>
        </footer>
      </div>
      {/* МОДАЛЬНОЕ ОКНО (УВЕЛИЧЕНИЕ В ЦЕНТР) */}
      {selectedArt && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4 md:p-10 transition-opacity duration-300 cursor-auto"
          onClick={() => setSelectedArt(null)} 
        >
          {/* Кнопка закрытия */}
          <button 
            className="absolute top-6 right-6 text-white text-5xl hover:text-lime-400 transition-colors z-[110]"
            onClick={(e) => { e.stopPropagation(); setSelectedArt(null); }}
          >
            ×
          </button>
          
          {/* Контейнер для картинки и текста */}
          <div 
            className="relative w-full max-w-4xl h-[75vh] flex flex-col items-center justify-center animate-fade-in"
            onClick={(e) => e.stopPropagation()} 
          >
            {/* Картинка */}
            <div className="relative w-full h-full flex-1">
              <Image 
                src={selectedArt.src} 
                alt={selectedArt.title} 
                fill 
                className="object-contain" 
              />
            </div>
            
            {/* Подпись под картиной */}
            <div className="w-full mt-4 text-center border-t border-gray-800 pt-4">
              <h3 className="text-2xl md:text-4xl font-bold text-white mb-2">{selectedArt.title}</h3>
              <p className="text-gray-400 font-accent text-sm md:text-base uppercase tracking-widest">{selectedArt.desc}</p>
            </div>
          </div>
        </div>
      )}
    
    </main>
  );
}