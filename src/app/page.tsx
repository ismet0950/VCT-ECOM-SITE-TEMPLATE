"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import mainImage from "./images/Main_image-1.png";
import mainImage2 from "./images/Main_image-2.png";
import mainImage3 from "./images/Main_image-3.png";
import mainImage1kg from "./images/Main_image_1kg.png";
import mainImage1kgOptions from "./images/Main_image_1kg_options.png";

const products = [
  {
    id: 1,
    title: "Viktoria Əsas Paket",
    description:
      "Gündəlik istifadə üçün ideal toz boya. Solmuş geyimlərə ev şəraitində yeni görünüş verir.",
    image: mainImage,
  },
  {
    id: 2,
    title: "Viktoria 1 KQ Paket",
    description:
      "Quru təmizləmə, otel və peşəkar istifadələr üçün daha sərfəli həcm. Rəngi bərabər tutur.",
    image: mainImage1kg,
  },
  {
    id: 3,
    title: "Viktoria Rəng Seçimləri",
    description:
      "Geniş rəng palitrası ilə fərqli parçalar üçün doğru tonu rahat seçməyə imkan yaradır.",
    image: mainImage1kgOptions,
  },
];

const usefulLinks = [
  {
    label: "Viktoria paltar boyası ilə evdə metal qabda boyama etmək olarmı?",
    href: "https://viktoria-az.store/bloq1.html",
  },
  {
    label: "Paltaryuyanda boyaya bilərəm?",
    href: "https://viktoria-az.store/bloq2.html",
  },
  {
    label: "Fiske (sabitləşdirici) istifadə etmək məcburidir?",
    href: "https://viktoria-az.store/bloq3.html",
  },
  {
    label: "Viktoria boya nə qədər qalıcıdır?",
    href: "https://viktoria-az.store/bloq4.html",
  },
  {
    label: "Hansı materialları qaynatmaq olar, hansıları qaynatmaq tövsiyyə edilmir?",
    href: "https://viktoria-az.store/bloq5.html",
  },
  {
    label: "Paltar boyası harada satılır? | Onlayn mağaza bələdçisi",
    href: "https://viktoria-az.store/bloq6.html",
  },
  {
    label: "Qara paltar boyası | İstifadə və Bakıdakı seçimlər",
    href: "https://viktoria-az.store/bloq7.html",
  },
  {
    label: "Qara sinka nədir? Əslində qara boya ilə eynidirmi?",
    href: "https://viktoria-az.store/bloq9.html",
  },
  {
    label: "Solmuş geyimlərə yeni həyat: WhatsApp-la bir kliklə sifariş",
    href: "https://viktoria-az.store/bloq10.html",
  },
];

const accordionData = [
  {
    key: "meqsedimiz",
    title: "Məqsədimiz",
    content:
      "Solmuş və istifadəsiz görünən geyimləri ev şəraitində təhlükəsiz boyayıb yenidən istifadəyə qaytarmaq, büdcəyə qənaət və davamlı istehlak vərdişini təşviq etməkdir.",
  },
  {
    key: "haqqimizda",
    title: "Haqqımızda",
    content:
      "Victoria yüksək keyfiyyətli paltar boyaları ilə fərqli parça növlərində sabit və canlı nəticə təqdim edir. Məqsədimiz sadə istifadə ilə peşəkar görünüş yaratmaqdır.",
  },
  {
    key: "mehsullarimiz",
    title: "Məhsullarımız",
    content:
      "10 qram əsas paketlər, 1 kq sərfəli paketlər və geniş rəng seçimləri ilə həm fərdi, həm də peşəkar ehtiyaclara uyğun həllər təqdim edirik.",
  },
];

export default function Home() {
  const [activeProductIndex, setActiveProductIndex] = useState(0);
  const [activeHowToImageIndex, setActiveHowToImageIndex] = useState(0);
  const [openAccordion, setOpenAccordion] = useState<string | null>("meqsedimiz");

  const activeProduct = products[activeProductIndex];

  const nextProduct = () => {
    setActiveProductIndex((prev) => (prev + 1) % products.length);
  };

  const prevProduct = () => {
    setActiveProductIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  const howToImages = [mainImage2, mainImage3];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveProductIndex((prev) => (prev + 1) % products.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveHowToImageIndex((prev) => (prev + 1) % howToImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [howToImages.length]);

  return (
    <main className="min-h-screen bg-[#E5E5E5] text-[#000000]">
      <header className="fixed top-0 z-50 w-full bg-transparent">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 text-[#FFFFFF] md:px-10">
          <a href="#ana-sehife" className="text-2xl font-bold tracking-wide">
            Victoria
          </a>
          <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
            <a href="#ana-sehife" className="transition hover:text-[#FCA311]">
              Ana Səhifə
            </a>
            <a href="#kataloq" className="transition hover:text-[#FCA311]">
              Kataloq
            </a>
            <a href="#boyama-qaydalari" className="transition hover:text-[#FCA311]">
              Boyama qaydaları
            </a>
            <a
              href="https://wa.me/994554828424?text=Salam%20Victoria%20paltar%20boyas%C4%B1%20sifari%C5%9F%20etm%C9%99k%20ist%C9%99yir%C9%99m"
              target="_blank"
              rel="noreferrer noopener"
              className="rounded-full bg-[#FCA311] px-4 py-2 font-semibold text-[#000000] transition hover:bg-[#FFFFFF]"
            >
              WhatsApp ilə Əlaqə
            </a>
          </nav>
        </div>
      </header>

      <section
        id="ana-sehife"
        className="hero-bg relative flex min-h-screen items-center justify-center bg-[#14213D]"
      >
        <div className="mx-auto w-full max-w-7xl px-6 pt-20 text-[#FFFFFF] md:px-10">
          <div className="max-w-2xl space-y-5">
            <p className="inline-block rounded-full bg-[#FCA311] px-4 py-1 text-xs font-bold tracking-wide text-[#000000]">
              Azərbaycanda ən geniş rəng seçimi
            </p>
            <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
              Victoria Paltar Boyaları ilə geyimlərinizə yeni həyat verin
            </h1>
            <p className="text-base text-[#E5E5E5] md:text-lg">
              60+ rəng, yüksək keyfiyyətli nəticə və sadə istifadə qaydaları ilə ev şəraitində
              paltar boyama artıq daha rahatdır.
            </p>
            <a
              href="#kataloq"
              className="inline-block rounded-full bg-[#FCA311] px-7 py-3 text-sm font-bold text-[#000000] transition hover:bg-[#FFFFFF]"
            >
              Rənglərə bax
            </a>
          </div>
        </div>
      </section>

      <section id="kataloq" className="mx-auto w-full max-w-7xl px-6 py-20 md:px-10">
        <h2 className="mb-10 text-3xl font-bold text-[#14213D] md:text-4xl">Məhsullarımız</h2>
        <div className="grid gap-8 rounded-3xl bg-[#FFFFFF] p-6 shadow-sm md:grid-cols-[1fr_1.25fr] md:p-10">
          <div className="flex min-h-[420px] flex-col justify-between gap-8 rounded-2xl bg-[#E5E5E5] p-7 md:p-8">
            <div key={activeProduct.id} className="animate-[fadeSlideIn_550ms_ease]">
              <p className="text-base font-semibold uppercase tracking-wide text-[#14213D]">
                Seçilmiş məhsul
              </p>
              <h3 className="mt-4 text-3xl leading-tight font-bold text-[#000000] md:text-4xl">
                {activeProduct.title}
              </h3>
              <p className="mt-5 text-lg leading-relaxed text-[#14213D]">{activeProduct.description}</p>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={prevProduct}
                className="cursor-pointer rounded-full bg-[#14213D] px-7 py-3 text-base font-semibold text-[#FFFFFF] transition hover:bg-[#000000]"
              >
                Geri
              </button>
              <button
                onClick={nextProduct}
                className="cursor-pointer rounded-full bg-[#FCA311] px-7 py-3 text-base font-semibold text-[#000000] transition hover:bg-[#14213D] hover:text-[#FFFFFF]"
              >
                İrəli
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="relative h-[420px] w-full cursor-pointer overflow-hidden rounded-2xl bg-[#E5E5E5]">
              {products.map((product, index) => (
                <div
                  key={product.id}
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    activeProductIndex === index ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-contain p-6"
                    priority={index === 0}
                  />
                </div>
              ))}
            </div>

            <div className="flex justify-center gap-2">
              {products.map((product, index) => (
                <button
                  key={product.id}
                  onClick={() => setActiveProductIndex(index)}
                  aria-label={`${product.title} şəkli`}
                  className={`h-2.5 w-8 cursor-pointer rounded-full transition ${
                    activeProductIndex === index ? "bg-[#FCA311]" : "bg-[#14213D]/30"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="boyama-qaydalari" className="bg-[#14213D] py-20 text-[#FFFFFF]">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-6 md:grid-cols-2 md:px-10">
          <div>
            <h2 className="text-3xl font-bold md:text-4xl">Necə istifadə olunur?</h2>
            <ol className="mt-6 space-y-4 text-[#E5E5E5]">
              <li>1. Paltarı əvvəlcədən təmizləyin və nəmli saxlayın.</li>
              <li>2. Boyanı ilıq suda tam həll edin və uyğun qaba əlavə edin.</li>
              <li>3. Parçanı 20-40 dəqiqə qarışdıraraq boyayın.</li>
              <li>4. Sonra soyuq su ilə durulayıb kölgədə qurudun.</li>
            </ol>
          </div>
          <div className="relative h-[360px] cursor-pointer overflow-hidden rounded-3xl bg-[#FFFFFF] p-4">
            {howToImages.map((image, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  activeHowToImageIndex === index ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image
                  src={image}
                  alt={`Boyama qaydası ${index + 2}`}
                  fill
                  className="object-contain p-6"
                  priority={index === 0}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-20 md:px-10">
        <h2 className="mb-8 text-3xl font-bold text-[#14213D] md:text-4xl">Çatdırılma və məlumatlar</h2>
        <div className="space-y-4">
          <article className="rounded-2xl border border-[#14213D]/15 bg-[#FFFFFF] p-5">
            <h3 className="text-lg font-semibold text-[#000000]">Çatdırılma xidməti</h3>
            <p className="mt-3 text-[#14213D]">
              Azərpoçt ilə Bakı və bölgələrə çatdırılma edilir. Bakıya təxmini 2 iş günü,
              bölgələrə 3-4 iş günü ərzində çatır. 5 ədəddən yuxarı sifarişlərdə çatdırılma
              pulsuzdur.
            </p>
          </article>

          {accordionData.map((item) => {
            const isOpen = openAccordion === item.key;
            return (
              <article key={item.key} className="rounded-2xl border border-[#14213D]/15 bg-[#FFFFFF]">
                <button
                  onClick={() => setOpenAccordion(isOpen ? null : item.key)}
                  className="flex w-full items-center justify-between px-5 py-4 text-left"
                >
                  <span className="text-base font-semibold text-[#000000]">{item.title}</span>
                  <span className="text-2xl font-bold text-[#FCA311]">{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-[#14213D]">
                    <p>{item.content}</p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <footer className="bg-[#000000] py-16 text-[#E5E5E5]">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 md:grid-cols-3 md:px-10">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-[#FFFFFF]">Klikləyin oxuyun</h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {usefulLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-sm transition hover:text-[#FCA311]"
                  >
                    ✔ {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-7 rounded-2xl bg-[#14213D] p-6">
            <div>
              <p className="text-sm text-[#E5E5E5]">Bizi dəyərləndirin</p>
              <p className="mt-2 text-2xl tracking-wider text-[#FCA311]">★★★★★</p>
              <p className="mt-1 text-sm">4.8 / 5 Reytinq</p>
              <a
                href="https://www.viktoria-az.store/reyler.html"
                target="_blank"
                rel="noreferrer noopener"
                className="mt-4 inline-block rounded-full bg-[#FCA311] px-4 py-2 text-sm font-semibold text-[#000000] transition hover:bg-[#FFFFFF]"
              >
                Rəylərə bax
              </a>
            </div>

            <div>
              <p className="text-sm text-[#E5E5E5]">Bizi izləyin</p>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href="https://instagram.com/paltar_boyalari"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="rounded-full border border-[#FFFFFF]/25 px-4 py-2 text-xs font-semibold transition hover:border-[#FCA311] hover:text-[#FCA311]"
                >
                  Instagram
                </a>
                <a
                  href="https://tiktok.com/@paltar_boyalari"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="rounded-full border border-[#FFFFFF]/25 px-4 py-2 text-xs font-semibold transition hover:border-[#FCA311] hover:text-[#FCA311]"
                >
                  TikTok
                </a>
                <a
                  href="https://t.me/paltar_boyalari"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="rounded-full border border-[#FFFFFF]/25 px-4 py-2 text-xs font-semibold transition hover:border-[#FCA311] hover:text-[#FCA311]"
                >
                  Telegram
                </a>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-10 text-center text-xs text-[#E5E5E5]/70">
          © 2026 Victoria Paltar Boyaları. Bütün hüquqlar qorunur.
        </p>
      </footer>

      <a
        href="https://wa.me/994554828424?text=Salam%20Victoria%20paltar%20boyas%C4%B1%20sifari%C5%9F%20etm%C9%99k%20ist%C9%99yir%C9%99m"
        target="_blank"
        rel="noreferrer noopener"
        aria-label="WhatsApp ilə əlaqə"
        className="whatsapp-fab fixed right-5 bottom-5 z-50 rounded-full bg-[#FCA311] p-4 text-[#000000] shadow-lg"
      >
        <span className="relative block h-7 w-7">
          <svg viewBox="0 0 32 32" fill="currentColor" className="h-7 w-7">
            <path d="M16 3C8.82 3 3 8.82 3 16c0 2.29.6 4.53 1.73 6.5L3.1 29l6.67-1.6A12.95 12.95 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3Zm0 23.72c-1.98 0-3.9-.55-5.56-1.58l-.4-.24-3.95.95.98-3.85-.26-.4A10.67 10.67 0 1 1 16 26.72Zm5.84-8.03c-.32-.16-1.9-.94-2.2-1.04-.3-.1-.52-.16-.73.16-.21.32-.83 1.04-1.02 1.25-.19.21-.37.24-.7.08-.32-.16-1.36-.5-2.58-1.58-.95-.85-1.6-1.9-1.78-2.22-.18-.31-.02-.48.14-.63.14-.14.32-.37.48-.55.16-.18.21-.31.32-.52.1-.21.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.39-.26-.62-.53-.53-.73-.54h-.62c-.21 0-.56.08-.85.39-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.25 3.44 5.45 4.82.76.33 1.36.53 1.82.67.76.24 1.45.21 2 .13.61-.09 1.9-.77 2.16-1.51.27-.74.27-1.37.19-1.51-.08-.14-.29-.21-.61-.37Z" />
          </svg>
        </span>
      </a>
    </main>
  );
}
