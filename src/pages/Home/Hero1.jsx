

// import React, {
//   useState,
//   useEffect,
// } from 'react';

// import {
//   Link,
// } from 'react-router-dom';

// import axiosInstance from '../../utils/axiosInstance';

// import {
//   HOME_CONTENT_DEFAULTS,
// } from '../../utils/homeContentDefaults';

// import FestivalDecorations from '../../components/FestivalDecorations';

// const normalize = (value) =>
//   String(value || '')
//     .toLowerCase()
//     .replace(/[^a-z0-9]+/g, ' ')
//     .trim();

// const PRODUCT_RULES = [
//   {
//     id: 1,
//     search: 'Monitor III',

//     matches: (name) =>
//       /\bmonitor\s+(iii|3)\b/.test(name),
//   },

//   {
//     id: 2,
//     search: 'Mode C',

//     matches: (name) =>
//       /\bmode\s+(c|usb\s+c|type\s+c)\b/.test(
//         name
//       ),
//   },

//   {
//     id: 3,
//     search: 'Acton III',

//     matches: (name) =>
//       /\bacton\s+(iii|3)\b/.test(name),
//   },

//   {
//     id: 4,
//     search: 'Sonos Move',

//     matches: (name) =>
//       name.includes('sonos') &&
//       /\bmove\s+(ii|2)\b/.test(name),
//   },

//   {
//     id: 5,
//     search: 'Devialet Mania',

//     matches: (name) =>
//       name.includes('devialet') &&
//       /\bmania\b/.test(name),
//   },
// ];

// function getImageUrl(value, fallback) {
//   if (
//     typeof value !== 'string' ||
//     !value.trim()
//   ) {
//     return fallback;
//   }

//   const url = value.trim();

//   if (
//     url.startsWith('/') &&
//     !url.startsWith('//') &&
//     !/[\\\s]/.test(url)
//   ) {
//     return url;
//   }

//   try {
//     const parsed = new URL(url);

//     if (
//       parsed.protocol === 'https:' &&
//       !parsed.username &&
//       !parsed.password
//     ) {
//       return url;
//     }
//   } catch {
//     // Use the existing banner image.
//   }

//   return fallback;
// }

// function HeroImage({ slide, index }) {
//   const [failed, setFailed] =
//     useState(false);

//   const src = failed
//     ? slide.defaultImage
//     : getImageUrl(
//         slide.image,
//         slide.defaultImage
//       );

//   return (
//     <img
//       src={src}
//       alt={slide.alt}
//       loading={
//         index === 0 ? 'eager' : 'lazy'
//       }
//       fetchPriority={
//         index === 0 ? 'high' : 'auto'
//       }
//       decoding="async"
//       onError={() =>
//         setFailed(true)
//       }
//       className="w-full h-full object-cover"
//     />
//   );
// }

// export default function Hero({
//   heroSlides,
// }) {
//   const [
//     currentSlide,
//     setCurrentSlide,
//   ] = useState(0);

//   const [
//     matchedProducts,
//     setMatchedProducts,
//   ] = useState({});

//   const slides = PRODUCT_RULES.map(
//     (rule) => {
//       const defaultSlide =
//         HOME_CONTENT_DEFAULTS.content
//           .heroSlides.find(
//             (slide) =>
//               slide.id === rule.id
//           );

//       const savedSlide =
//         Array.isArray(heroSlides)
//           ? heroSlides.find(
//               (slide) =>
//                 slide.id === rule.id
//             )
//           : null;

//       return {
//         ...defaultSlide,
//         ...savedSlide,
//         ...rule,
//         defaultImage:
//           defaultSlide.image,
//       };
//     }
//   );

//   useEffect(() => {
//     let cancelled = false;

//     const fetchProducts = async () => {
//       try {
//         const { data } =
//           await axiosInstance.get(
//             '/products'
//           );

//         const products =
//           Array.isArray(data)
//             ? data
//             : Array.isArray(
//                 data?.products
//               )
//               ? data.products
//               : [];

//         const matches = {};

//         PRODUCT_RULES.forEach(
//           (slide) => {
//             const product =
//               products.find(
//                 (item) =>
//                   item?._id &&
//                   slide.matches(
//                     normalize(
//                       item.name
//                     )
//                   )
//               );

//             if (product) {
//               matches[slide.id] =
//                 product;
//             }
//           }
//         );

//         if (!cancelled) {
//           setMatchedProducts(
//             matches
//           );
//         }
//       } catch (error) {
//         console.error(
//           'Error fetching hero products:',
//           error
//         );
//       }
//     };

//     fetchProducts();

//     return () => {
//       cancelled = true;
//     };
//   }, []);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentSlide(
//         (previous) =>
//           (previous + 1) %
//           PRODUCT_RULES.length
//       );
//     }, 3000);

//     return () =>
//       clearInterval(timer);
//   }, []);

//   return (
//     <section
//       aria-label="Featured products"
//       aria-roledescription="carousel"
//       className="relative w-full h-[60vh] md:h-[80vh] bg-black overflow-hidden"
//       style={{
//         fontFamily:
//           '"SF Pro Display", "SF Pro Icons", "Helvetica Neue", Helvetica, Arial, sans-serif',
//       }}
//     >
//       {slides.map(
//         (slide, index) => {
//           const isActive =
//             index === currentSlide;

//           const product =
//             matchedProducts[
//               slide.id
//             ];

//           const destination =
//             product
//               ? `/product/${product._id}`
//               : `/shop?search=${encodeURIComponent(
//                   slide.search
//                 )}`;

//           return (
//             <div
//               key={slide.id}
//               role="group"
//               aria-roledescription="slide"
//               aria-label={`${
//                 index + 1
//               } of ${
//                 slides.length
//               }: ${slide.title}`}
//               aria-hidden={!isActive}
//               inert={!isActive}
//               className={`absolute inset-0 transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${
//                 isActive
//                   ? 'opacity-100 z-10'
//                   : 'opacity-0 z-0 pointer-events-none'
//               }`}
//             >
//               <div className="flex flex-col md:flex-row w-full h-full">
//                 <Link
//                   to={destination}
//                   aria-label={
//                     product
//                       ? `View ${product.name}`
//                       : `Browse ${slide.title}`
//                   }
//                   className="block w-full md:w-[60%] h-1/2 md:h-full relative shrink-0"
//                 >
//                   <div
//                     aria-hidden="true"
//                     className="absolute inset-0 bg-gradient-to-t from-black via-black/5 to-transparent z-10 md:bg-gradient-to-r md:from-transparent md:to-black pointer-events-none"
//                   />

//                   <HeroImage
//                     key={`${slide.id}:${slide.image}`}
//                     slide={slide}
//                     index={index}
//                   />
//                 </Link>

//                 <div className="w-full md:w-[40%] h-1/2 md:h-full flex flex-col justify-center items-center md:items-start text-center md:text-left px-6 py-6 md:px-12 z-20 bg-black text-white">
//                   <h2 className="text-xl md:text-4xl font-sans font-bold uppercase mb-3 md:mb-4 tracking-tight leading-tight">
//                     {slide.title}
//                   </h2>

//                   <p className="text-gray-400 text-xs md:text-lg font-light mb-6 md:mb-8 leading-relaxed max-w-sm md:max-w-none">
//                     {slide.subtitle}
//                   </p>

//                   <Link
//                     to={destination}
//                     className="inline-flex items-center justify-center w-max px-6 py-2.5 md:px-8 md:py-3 bg-white text-black font-bold uppercase tracking-widest text-xs hover:bg-[#C8A253] hover:text-white transition-all duration-300"
//                   >
//                     {product
//                       ? slide.shopButtonText
//                       : slide.browseButtonText}
//                   </Link>
//                 </div>
//               </div>
//             </div>
//           );
//         }
//       )}

//       <div className="absolute bottom-3 left-6 md:bottom-6 md:left-12 z-30 flex items-center gap-3">
//         {slides.map(
//           (slide, index) => (
//             <button
//               key={slide.id}
//               type="button"
//               aria-label={`Show ${slide.title}`}
//               aria-pressed={
//                 currentSlide ===
//                 index
//               }
//               onClick={() =>
//                 setCurrentSlide(
//                   index
//                 )
//               }
//               className="flex items-center justify-center min-w-6 min-h-6"
//             >
//               <span
//                 aria-hidden="true"
//                 className={`h-1.5 rounded-full transition-all duration-300 ${
//                   index ===
//                   currentSlide
//                     ? 'w-8 bg-white'
//                     : 'w-2 bg-white/40'
//                 }`}
//               />
//             </button>
//           )
//         )}
//       </div>

//       <FestivalDecorations
//         target="hero"
//       />
//     </section>
//   );
// }

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axiosInstance from '../../utils/axiosInstance';
import { HOME_CONTENT_DEFAULTS } from '../../utils/homeContentDefaults';
import FestivalDecorations, { useActiveFestivalThemeState } from '../../components/FestivalDecorations';

const normalize = value => String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

const PRODUCT_RULES = [
  { id: 1, search: 'Monitor III', matches: name => /\bmonitor\s+(iii|3)\b/.test(name) },
  { id: 2, search: 'Mode C', matches: name => /\bmode\s+(c|usb\s+c|type\s+c)\b/.test(name) },
  { id: 3, search: 'Acton III', matches: name => /\bacton\s+(iii|3)\b/.test(name) },
  { id: 4, search: 'Sonos Move', matches: name => name.includes('sonos') && /\bmove\s+(ii|2)\b/.test(name) },
  { id: 5, search: 'Devialet Mania', matches: name => name.includes('devialet') && /\bmania\b/.test(name) },
];

function getImageUrl(value, fallback = '') {
  if (typeof value !== 'string' || !value.trim()) return fallback;
  const url = value.trim();
  if (url.startsWith('/') && !url.startsWith('//') && !/[\\\s]/.test(url)) return url;
  try {
    const parsed = new URL(url);
    if (parsed.protocol === 'https:' && !parsed.username && !parsed.password) return url;
  } catch { /* Fall back to the original banner. */ }
  return fallback;
}

function getBannerLink(value) {
  if (typeof value !== 'string') return '';
  const link = value.trim();
  if (!link || /[\x00-\x1f\x7f\\]/.test(link)) return '';
  if (link.startsWith('/') && !link.startsWith('//')) return link;
  try {
    const url = new URL(link);
    if (url.protocol === 'https:' && !url.username && !url.password) return link;
  } catch { /* Invalid or unsupported link. */ }
  return '';
}

function HeroImage({ slide, index }) {
  const [failed, setFailed] = useState(false);
  const src = failed ? slide.defaultImage : getImageUrl(slide.image, slide.defaultImage);
  return (
    <img src={src} alt={slide.alt} loading={index === 0 ? 'eager' : 'lazy'}
      fetchPriority={index === 0 ? 'high' : 'auto'} decoding="async"
      onError={() => setFailed(true)} className="h-full w-full object-cover" />
  );
}

function useMobileHero() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(max-width: 767px), (max-width: 1023px) and (orientation: portrait)').matches : false
  );
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const media = window.matchMedia('(max-width: 767px), (max-width: 1023px) and (orientation: portrait)');
    const update = () => setIsMobile(media.matches);
    update();
    if (media.addEventListener) {
      media.addEventListener('change', update);
      return () => media.removeEventListener('change', update);
    }
    media.addListener?.(update);
    return () => media.removeListener?.(update);
  }, []);
  return isMobile;
}

const BANNER_CACHE_KEY = 'truee-festival-image-v1';

function readBannerCache(requestKey, candidates) {
  if (!requestKey) return null;
  try {
    const cached = JSON.parse(sessionStorage.getItem(BANNER_CACHE_KEY) || 'null');
    if (cached?.key !== requestKey || !candidates.includes(cached.src) ||
        !Number.isFinite(cached.width) || !Number.isFinite(cached.height) ||
        cached.width <= 0 || cached.height <= 0 ||
        cached.width > 10000 || cached.height > 10000) return null;
    return cached;
  } catch { return null; }
}

function writeBannerCache(banner) {
  try { sessionStorage.setItem(BANNER_CACHE_KEY, JSON.stringify(banner)); } catch { /* optional cache */ }
}

// Wait for the requested festival artwork before revealing any original slide.
// If the image fails, try the desktop image before restoring originals.
function useFestivalBanner(theme) {
  const isMobile = useMobileHero();
  const hero = theme?.hero;
  const mode = theme?.isActive === true && ['replace', 'append'].includes(hero?.mode)
    ? hero.mode : 'original';
  const desktop = mode !== 'original' ? getImageUrl(hero?.desktopImageUrl) : '';
  const mobile = mode !== 'original' ? getImageUrl(hero?.mobileImageUrl) : '';
  const preferred = isMobile && mobile ? mobile : desktop;
  const fallback = isMobile && mobile && mobile !== desktop ? desktop : '';
  const requestKey = mode !== 'original' && desktop
    ? JSON.stringify([theme?._id, mode, preferred, fallback, isMobile]) : '';
  const [loaded, setLoaded] = useState(() => readBannerCache(requestKey, [preferred, fallback]));
  const [broken, setBroken] = useState(null);

  useEffect(() => {
    setBroken(null);
    if (!requestKey || !preferred) {
      setLoaded(null);
      return;
    }
    let cancelled = false;
    let image;
    let imageTimer;
    const candidates = [...new Set([preferred, fallback].filter(Boolean))];
    const load = index => {
      if (cancelled) return;
      if (index >= candidates.length) {
        setLoaded({ key: requestKey, src: '' });
        return;
      }
      const src = candidates[index];
      image = new Image();
      const candidate = image;
      let settled = false;
      const finish = success => {
        if (cancelled || settled) return;
        settled = true;
        clearTimeout(imageTimer);
        candidate.onload = null;
        candidate.onerror = null;
        if (success) {
          const value = { key: requestKey, src, width: candidate.naturalWidth || 1920, height: candidate.naturalHeight || 703 };
          writeBannerCache(value);
          setLoaded(value);
        } else load(index + 1);
      };
      candidate.onload = () => finish(true);
      candidate.onerror = () => finish(false);
      imageTimer = setTimeout(() => finish(false), 8000);
      candidate.src = src;
    };
    load(0);
    return () => {
      cancelled = true;
      clearTimeout(imageTimer);
      if (image) {
        image.onload = null;
        image.onerror = null;
      }
    };
  }, [requestKey, preferred, fallback]);

  const available = requestKey && loaded?.key === requestKey && loaded.src &&
    !(broken?.key === requestKey && broken.src === loaded.src);
  const banner = available ? {
    id: 'festival-banner',
    isFestival: true,
    title: theme.festivalName || 'Festival campaign',
    alt: hero.alt || theme.campaignName || theme.festivalName || 'TRUEE festival campaign',
    imageUrl: loaded.src,
    imageWidth: loaded.width,
    imageHeight: loaded.height,
    // When no mobile image is available, keep the entire landscape artwork
    // visible instead of cropping its embedded greeting text.
    desktopOnMobile: isMobile && (!mobile || loaded.src !== mobile),
    linkUrl: getBannerLink(hero.linkUrl),
    ctaLabel: typeof hero.ctaLabel === 'string' ? hero.ctaLabel.trim() : '',
    onError: () => {
      // A post-preload render failure should also fall back to the desktop image.
      if (fallback && loaded.src !== fallback) setLoaded({ key: requestKey, src: fallback });
      else setBroken({ key: requestKey, src: loaded.src });
    },
  } : null;

  return { mode, banner, loading: Boolean(requestKey && loaded?.key !== requestKey) };
}

function FestivalBannerSlide({ slide }) {
  const content = (
    <>
      <img src={slide.imageUrl} alt={slide.alt} width={slide.imageWidth || undefined} height={slide.imageHeight || undefined} loading="eager" fetchPriority="high"
        decoding="async" onError={slide.onError}
        className="block h-auto w-full" />
      {slide.linkUrl && slide.ctaLabel && (
        <span className="relative z-20 mx-auto my-3 flex w-max max-w-[90%] items-center justify-center bg-white px-6 py-3
          text-xs font-bold uppercase tracking-widest text-black transition-colors hover:bg-[#C8A253]
          md:absolute md:bottom-12 md:right-14 md:m-0 md:inline-flex md:px-8">
          {slide.ctaLabel}
        </span>
      )}
    </>
  );
  if (slide.linkUrl.startsWith('/')) {
    return <Link to={slide.linkUrl} className="relative flow-root w-full" aria-label={slide.ctaLabel || slide.alt}>{content}</Link>;
  }
  if (slide.linkUrl) {
    return <a href={slide.linkUrl} className="relative flow-root w-full" aria-label={slide.ctaLabel || slide.alt}>{content}</a>;
  }
  return <div className="relative w-full">{content}</div>;
}

function resolveSlides(originalSlides, banner, mode) {
  if (banner && mode === 'replace') return [banner];
  if (banner && mode === 'append') return [banner, ...originalSlides];
  return originalSlides;
}

export default function Hero({ heroSlides }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [matchedProducts, setMatchedProducts] = useState({});
  const { theme, ready } = useActiveFestivalThemeState();
  const { mode, banner, loading } = useFestivalBanner(theme);
  const waitingForHero = !ready || loading;

  const originalSlides = PRODUCT_RULES.map(rule => {
    const defaultSlide = HOME_CONTENT_DEFAULTS.content.heroSlides.find(slide => slide.id === rule.id);
    const savedSlide = Array.isArray(heroSlides) ? heroSlides.find(slide => slide.id === rule.id) : null;
    return { ...defaultSlide, ...savedSlide, ...rule, defaultImage: defaultSlide?.image };
  });

  // Only change the displayed array. Published homeContent remains unchanged.
  const slides = resolveSlides(originalSlides, banner, mode);
  const activeIndex = slides.length > 1 ? currentSlide % slides.length : 0;
  const activeFestival = slides[activeIndex]?.isFestival === true;
  const needsMobileNavSpace = activeFestival && slides[activeIndex].desktopOnMobile;
  const layoutKey = waitingForHero ? 'loading' : banner ? `${mode}:${banner.imageUrl}` : 'original';

  // No /products request is needed when the only displayed slide is a banner.
  const showProducts = !waitingForHero && !(banner && mode === 'replace');
  useEffect(() => {
    if (!showProducts) return;
    let cancelled = false;
    const fetchProducts = async () => {
      try {
        const { data } = await axiosInstance.get('/products');
        const products = Array.isArray(data) ? data : Array.isArray(data?.products) ? data.products : [];
        const matches = {};
        PRODUCT_RULES.forEach(slide => {
          const product = products.find(item => item?._id && slide.matches(normalize(item.name)));
          if (product) matches[slide.id] = product;
        });
        if (!cancelled) setMatchedProducts(matches);
      } catch (error) {
        if (!cancelled) console.error('Error fetching hero products:', error);
      }
    };
    void fetchProducts();
    return () => { cancelled = true; };
  }, [showProducts]);

  useEffect(() => {
    setCurrentSlide(0);
  }, [layoutKey]);

  useEffect(() => {
    if (waitingForHero || slides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide(previous => (previous + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [slides.length, layoutKey, waitingForHero]);

  if (waitingForHero) {
    // A quiet, non-interactive loading surface instead of flashing a wrong slide.
    return (
      <section aria-label="Loading featured products" aria-busy="true"
        data-hero-mode="loading"
        className="relative w-full overflow-hidden bg-black pt-[75px] md:pt-0">
        <div className="aspect-[1920/703] w-full bg-gradient-to-r from-black via-zinc-900/50 to-black" />
        <span className="sr-only" role="status">Loading featured banner</span>
      </section>
    );
  }

  return (
    <section aria-label="Featured products" aria-roledescription={slides.length > 1 ? 'carousel' : undefined}
      data-hero-mode={banner ? mode : 'original'}
      className={`relative w-full overflow-hidden bg-black ${activeFestival ? (needsMobileNavSpace ? 'h-auto pt-[75px]' : 'h-auto') : 'h-[60vh] md:h-[80vh]'}`}
      style={{ fontFamily: '"SF Pro Display", "SF Pro Icons", "Helvetica Neue", Helvetica, Arial, sans-serif' }}>
      {slides.map((slide, index) => {
        const isActive = index === activeIndex;
        const product = matchedProducts[slide.id];
        const destination = slide.isFestival ? slide.linkUrl : product ? `/product/${product._id}` : `/shop?search=${encodeURIComponent(slide.search)}`;
        return (
          <div key={slide.id} role="group" aria-roledescription={slides.length > 1 ? 'slide' : undefined}
            aria-label={`${index + 1} of ${slides.length}: ${slide.title}`}
            aria-hidden={!isActive} inert={!isActive}
            className={`${slide.isFestival && isActive ? 'relative w-full' : 'absolute inset-0'} transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${isActive ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0'}`}>
            {slide.isFestival ? (
              <FestivalBannerSlide slide={slide} />
            ) : (
              <div className="flex h-full w-full flex-col md:flex-row">
                <Link to={destination} aria-label={product ? `View ${product.name}` : `Browse ${slide.title}`}
                  className="relative block h-1/2 w-full shrink-0 md:h-full md:w-[60%]">
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black via-black/5 to-transparent md:bg-gradient-to-r md:from-transparent md:to-black" />
                  <HeroImage key={`${slide.id}:${slide.image}`} slide={slide} index={index} />
                </Link>
                <div className="z-20 flex h-1/2 w-full flex-col items-center justify-center bg-black px-6 py-6 text-center text-white md:h-full md:w-[40%] md:items-start md:px-12 md:text-left">
                  <h2 className="mb-3 font-sans text-xl font-bold uppercase leading-tight tracking-tight md:mb-4 md:text-4xl">{slide.title}</h2>
                  <p className="mb-6 max-w-sm text-xs font-light leading-relaxed text-gray-400 md:mb-8 md:max-w-none md:text-lg">{slide.subtitle}</p>
                  <Link to={destination} className="inline-flex w-max items-center justify-center bg-white px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-black transition-all duration-300 hover:bg-[#C8A253] hover:text-white md:px-8 md:py-3">
                    {product ? slide.shopButtonText : slide.browseButtonText}
                  </Link>
                </div>
              </div>
            )}
          </div>
        );
      })}
      {slides.length > 1 && (
        <div className="absolute bottom-3 left-6 z-30 flex items-center gap-3 md:bottom-6 md:left-12">
          {slides.map((slide, index) => (
            <button key={slide.id} type="button" aria-label={`Show ${slide.title}`} aria-pressed={activeIndex === index}
              onClick={() => setCurrentSlide(index)} className="flex min-h-6 min-w-6 items-center justify-center">
              <span aria-hidden="true" className={`h-1.5 rounded-full transition-all duration-300 ${index === activeIndex ? 'w-8 bg-white' : 'w-2 bg-white/40'}`} />
            </button>
          ))}
        </div>
      )}
      <FestivalDecorations target="hero" />
    </section>
  );
}
