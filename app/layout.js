import './globals.css';
import Script from 'next/script';

export const metadata = { 
    metadataBase: new URL('https://selivanovams.ru'),
    title: 'Селиванова Мария Сергеевна | врач-косметолог г.Оса',
    description: 'Врач-косметолог в Осе. Актуальный прайс-лист на контурную пластику, уходовые процедуры и аппаратные методики. Запись по телефону, на vk.com или MAX',
    alternates: { canonical: '/' },
    icons: {icon: '/favicon.svg',},
    openGraph: {
    title: 'Селиванова Мария Сергеевна — врач-косметолог в Осе',
    description: 'Индивидуальные программы ухода за лицом на основе диагностики кожи. Врач высшей категории с большим опытом работы в медицине.',
    url: '/',
    siteName: 'Селиванова М.С.',
    locale: 'ru_RU',
    type: 'website',
    images: [
      {
        url: '/assets/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Врач-косметолог Селиванова Мария Сергеевна, Оса',
      },
    ],
  },
     other: {
    "yandex-verification": "4d8b3eb7ff86ec8a",
    "google-site-verification": "xU9l7fIs807Wj6WTCR98myKHrZ7qcVSOCqZ7LJb-oeI",
     }
  };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': ['BeautySalon', 'MedicalBusiness'],
  '@id': 'https://selivanovams.ru/#business',
  name: 'Селиванова Мария Сергеевна — врач-косметолог',
  url: 'https://selivanovams.ru',
  telephone: '+79082468092',
  email: 'makkaloy@mail.ru',
  priceRange: 'от 1200 ₽',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'улица Степана Разина, 81 каб.7',
    addressLocality: 'Оса',
    addressRegion: 'Пермский край',
    addressCountry: 'RU',
  },
  geo: { '@type': 'GeoCoordinates', latitude: 57.287256, longitude: 55.476565 },
  sameAs: ['https://vk.com/cosmetologist_sms'],
  employee: {
    '@type': 'Person',
    name: 'Селиванова Мария Сергеевна',
    jobTitle: 'Врач-косметолог',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        {children}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
      {/* Яндекс Метрика */}
<Script id="yandex-metrika" strategy="afterInteractive">
  {`
    (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
    m[i].l=1*new Date();
    for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
    k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
    (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
    ym(116235668, "init", { clickmap: true, trackLinks: true, accurateTrackBounce: true });
  `}
</Script>
        {/* Google Analytics */}
<Script src="https://www.googletagmanager.com/gtag/js?id=G-YR7DVR64YK" strategy="afterInteractive" />
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-YR7DVR64YK');
  `}
</Script>
<noscript>
  <div>
    <img src="https://mc.yandex.ru/watch/116235668" style={{ position: 'absolute', left: '-9999px' }} alt="" />
  </div>
</noscript>
    </html>
  );
}