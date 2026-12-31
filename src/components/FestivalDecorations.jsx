// import {
//   useEffect,
//   useState,
//   useSyncExternalStore,
// } from 'react';

// import {
//   motion,
//   useReducedMotion,
// } from 'framer-motion';

// import api from '../utils/axiosInstance';

// import FestivalAnimation from './FestivalAnimation';

// import './FestivalDecorations.css';

// let currentTheme = null;
// let pending = null;
// let pollTimer;
// let expiryTimer;

// const listeners = new Set();

// function publish(theme) {
//   clearTimeout(expiryTimer);

//   currentTheme = theme;

//   for (const notify of listeners) {
//     notify();
//   }

//   if (theme?.endDate) {
//     const remaining =
//       new Date(theme.endDate).getTime() -
//       Date.now();

//     if (
//       remaining > 0 &&
//       remaining < 2147483647
//     ) {
//       expiryTimer = setTimeout(
//         () => publish(null),
//         remaining
//       );
//     }
//   }
// }

// async function refresh() {
//   if (pending) {
//     return pending;
//   }

//   pending = (async () => {
//     try {
//       const { data } = await api.get(
//         '/theme/active'
//       );

//       if (!data?.success) {
//         throw new Error(
//           'Theme unavailable.'
//         );
//       }

//       const theme = data.data;

//       publish(
//         theme?.isActive === true &&
//         Array.isArray(theme.decorations)
//           ? theme
//           : null
//       );
//     } catch {
//       publish(null);
//     } finally {
//       pending = null;
//     }
//   })();

//   return pending;
// }

// function onStorage(event) {
//   if (
//     event.key === 'truee-theme-updated'
//   ) {
//     void refresh();
//   }
// }

// function onVisibility() {
//   if (
//     document.visibilityState === 'visible'
//   ) {
//     void refresh();
//   }
// }

// function subscribe(notify) {
//   listeners.add(notify);

//   if (listeners.size === 1) {
//     void refresh();

//     pollTimer = setInterval(() => {
//       if (
//         document.visibilityState ===
//         'visible'
//       ) {
//         void refresh();
//       }
//     }, 30000);

//     window.addEventListener(
//       'truee-theme-updated',
//       refresh
//     );

//     window.addEventListener(
//       'storage',
//       onStorage
//     );

//     document.addEventListener(
//       'visibilitychange',
//       onVisibility
//     );
//   }

//   return () => {
//     listeners.delete(notify);

//     if (!listeners.size) {
//       clearInterval(pollTimer);
//       clearTimeout(expiryTimer);

//       window.removeEventListener(
//         'truee-theme-updated',
//         refresh
//       );

//       window.removeEventListener(
//         'storage',
//         onStorage
//       );

//       document.removeEventListener(
//         'visibilitychange',
//         onVisibility
//       );

//       currentTheme = null;
//     }
//   };
// }

// const snapshot = () => currentTheme;
// const serverSnapshot = () => null;

// const positions = [
//   'top-left',
//   'top-center',
//   'top-right',
//   'bottom-left',
//   'bottom-center',
//   'bottom-right',
// ];

// function safeImage(value) {
//   try {
//     const url = new URL(value);

//     return (
//       url.protocol === 'https:' &&
//       !url.username &&
//       !url.password
//     );
//   } catch {
//     return false;
//   }
// }

// function DecorationImage({
//   item,
//   target,
//   speed = 1,
// }) {
//   const [failed, setFailed] =
//     useState(false);

//   const reduceMotion =
//     useReducedMotion();

//   useEffect(() => {
//     setFailed(false);
//   }, [item.imageUrl]);

//   if (
//     failed ||
//     !safeImage(item.imageUrl) ||
//     !positions.includes(item.position)
//   ) {
//     return null;
//   }

//   const pace = Math.min(
//     2,
//     Math.max(
//       0.5,
//       Number(speed) || 1
//     )
//   );

//   const animation = reduceMotion
//     ? {
//         x: 0,
//         y: 0,
//         rotate: 0,
//       }
//     : target === 'header'
//       ? {
//           x: [-6, 6, -6],
//           y: [0, -2, 0],
//           rotate: [-1, 1, -1],
//         }
//       : {
//           x: [0, 2, 0],
//           y: [0, -10, 0],
//           rotate: [-0.8, 0.8, -0.8],
//         };

//   return (
//     <div
//       className={`truee-festival-image-slot truee-festival-${item.position}${
//         item.showOnMobile === false
//           ? ' truee-festival-desktop-only'
//           : ''
//       }`}
//       data-festival-image-target={target}
//       style={{
//         '--festival-width': `${
//           Math.min(
//             500,
//             Math.max(
//               24,
//               Number(item.width) || 140
//             )
//           )
//         }px`,

//         '--festival-mobile-width': `${
//           Math.min(
//             200,
//             Math.max(
//               24,
//               Number(item.mobileWidth) || 64
//             )
//           )
//         }px`,
//       }}
//     >
//       <motion.img
//         src={item.imageUrl}
//         alt=""
//         aria-hidden="true"
//         draggable={false}
//         decoding="async"
//         onError={() =>
//           setFailed(true)
//         }
//         initial={false}
//         animate={animation}
//         transition={
//           reduceMotion
//             ? {
//                 duration: 0,
//               }
//             : {
//                 duration:
//                   (
//                     target === 'header'
//                       ? 4.5
//                       : 4.8
//                   ) / pace,

//                 repeat: Infinity,
//                 ease: 'easeInOut',
//               }
//         }
//         className="truee-festival-image"
//         style={{
//           opacity:
//             Math.min(
//               100,
//               Math.max(
//                 10,
//                 Number(item.opacity) ||
//                   100
//               )
//             ) / 100,

//           transformOrigin:
//             target === 'header'
//               ? '50% 65%'
//               : '50% 90%',
//         }}
//       />
//     </div>
//   );
// }

// export function DecorationLayer({
//   decorations = [],
//   animation,
//   target,
//   festivalName = '',
// }) {
//   const isNewYear = /new[\s-]*year/i.test(festivalName);

//   return (
//     <div
//       className="truee-festival-layer"
//       data-festival-style={
//         isNewYear ? 'midnight-gold' : 'default'
//       }
//       aria-hidden="true"
//     >
//      <FestivalAnimation
//   settings={animation}
//   target={target}
//   sleighImageUrl={
//     animation?.santaImageUrl ||
//     decorations.find(
//       (item) => item.target === 'header'
//     )?.imageUrl ||
//     ''
//   }
// />

//       {decorations
//         .filter(
//           (item) =>
//             item.target === target
//         )
//         .map((item, index) => (
//           <DecorationImage
//             key={`${item.imageUrl}:${index}`}
//             item={item}
//             target={target}
//             speed={animation?.speed}
//           />
//         ))}
//     </div>
//   );
// }

// export default function FestivalDecorations({
//   target,
// }) {
//   const theme =
//     useSyncExternalStore(
//       subscribe,
//       snapshot,
//       serverSnapshot
//     );

//   if (
//     !theme ||
//     !['hero', 'header'].includes(target)
//   ) {
//     return null;
//   }

//   const now = Date.now();

//   if (
//     (
//       theme.startDate &&
//       new Date(
//         theme.startDate
//       ).getTime() > now
//     ) ||
//     (
//       theme.endDate &&
//       new Date(
//         theme.endDate
//       ).getTime() <= now
//     )
//   ) {
//     return null;
//   }

//   return (
//   <DecorationLayer
//     decorations={theme.decorations}
//     animation={theme.animation}
//     festivalName={theme.festivalName}
//     target={target}
//   />
// );
// }
import { useEffect, useState, useSyncExternalStore } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import api from '../utils/axiosInstance';
import FestivalAnimation, { isFestivalAnimationEnabled } from './FestivalAnimation';
import './FestivalDecorations.css';

const THEME_CACHE_KEY = 'truee-festival-snapshot-v1';
const THEME_CACHE_TTL = 60_000;
const initialThemeState = { theme: null, ready: false };

function readThemeCache() {
  try {
    const cached = JSON.parse(sessionStorage.getItem(THEME_CACHE_KEY) || 'null');
    const age = Date.now() - cached?.savedAt;
    if (!cached || !Number.isFinite(age) || age < 0 || age > THEME_CACHE_TTL ||
        cached.revision !== localStorage.getItem('truee-theme-updated')) return initialThemeState;
    if (cached.theme === null) return { theme: null, ready: true };
    return isActiveNow(cached.theme) ? { theme: cached.theme, ready: true } : initialThemeState;
  } catch { return initialThemeState; }
}

function writeThemeCache(theme) {
  try {
    sessionStorage.setItem(THEME_CACHE_KEY, JSON.stringify({
      savedAt: Date.now(), revision: localStorage.getItem('truee-theme-updated'), theme,
    }));
  } catch { /* Storage can be disabled. */ }
}

function discardThemeCache() {
  try { sessionStorage.removeItem(THEME_CACHE_KEY); } catch { /* optional cache */ }
}

let currentThemeState = readThemeCache();
let currentTheme = currentThemeState.theme;
let pending = null;
let pollTimer;
let expiryTimer;
let generation = 0;
const listeners = new Set();

function isActiveNow(theme) {
  if (theme?.isActive !== true) return false;
  const now = Date.now();
  const start = theme.startDate ? new Date(theme.startDate).getTime() : -Infinity;
  const end = theme.endDate ? new Date(theme.endDate).getTime() : Infinity;
  return start <= now && now < end;
}

function publish(theme) {
  clearTimeout(expiryTimer);
  currentTheme = isActiveNow(theme) ? theme : null;
  currentThemeState = { theme: currentTheme, ready: true };
  for (const notify of listeners) notify();
  scheduleExpiry();
}

function scheduleExpiry() {
  clearTimeout(expiryTimer);
  if (currentTheme?.endDate) {
    const remaining = new Date(currentTheme.endDate).getTime() - Date.now();
    if (remaining > 0 && remaining < 2147483647) {
      expiryTimer = setTimeout(() => { discardThemeCache(); publish(null); }, remaining);
    }
  }
}

async function refresh() {
  if (pending) return pending;
  const version = generation;
  pending = (async () => {
    try {
      const { data } = await api.get('/theme/active', { timeout: 8000 });
      if (!data?.success) throw new Error('Theme unavailable.');
      if (version === generation) {
        publish(data.data);
        writeThemeCache(currentTheme);
      }
    } catch {
      if (version === generation) {
        discardThemeCache();
        publish(null);
      }
    } finally {
      pending = null;
      if (version !== generation && listeners.size) void refresh();
    }
  })();
  return pending;
}

function onStorage(event) {
  if (event.key === 'truee-theme-updated') onThemeUpdated();
}
function onThemeUpdated() {
  discardThemeCache();
  generation++;
  void refresh();
}
function onVisibility() {
  if (document.visibilityState === 'visible') void refresh();
}
function subscribe(notify) {
  listeners.add(notify);
  if (listeners.size === 1) {
    scheduleExpiry();
    void refresh();
    pollTimer = setInterval(() => {
      if (document.visibilityState === 'visible') void refresh();
    }, 30000);
    window.addEventListener('truee-theme-updated', onThemeUpdated);
    window.addEventListener('storage', onStorage);
    document.addEventListener('visibilitychange', onVisibility);
  }
  return () => {
    listeners.delete(notify);
    if (!listeners.size) {
      generation++;
      clearInterval(pollTimer);
      clearTimeout(expiryTimer);
      window.removeEventListener('truee-theme-updated', onThemeUpdated);
      window.removeEventListener('storage', onStorage);
      document.removeEventListener('visibilitychange', onVisibility);
      currentThemeState = readThemeCache();
      currentTheme = currentThemeState.theme;
    }
  };
}

const snapshot = () => currentTheme;
const serverSnapshot = () => null;
const stateSnapshot = () => currentThemeState;
const stateServerSnapshot = () => initialThemeState;

// Distinguish an unresolved request from a confirmed inactive campaign.
export function useActiveFestivalThemeState() {
  return useSyncExternalStore(subscribe, stateSnapshot, stateServerSnapshot);
}

// The existing homepage hero can import this hook in the next stage.
export function useActiveFestivalTheme() {
  return useSyncExternalStore(subscribe, snapshot, serverSnapshot);
}

const positionClasses = {
  'top-left': 'left-2 top-2',
  'top-center': 'left-1/2 top-2 -translate-x-1/2',
  'top-right': 'right-2 top-2',
  'bottom-left': 'bottom-2 left-2',
  'bottom-center': 'bottom-2 left-1/2 -translate-x-1/2',
  'bottom-right': 'bottom-2 right-2',
};
const positions = Object.keys(positionClasses);

function safeImage(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password;
  } catch { return false; }
}
function clamp(value, min, max, fallback) {
  if (value === undefined || value === null || value === '') return fallback;
  const n = Number(value);
  return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : fallback;
}

function DecorationImage({ item, target, speed = 1 }) {
  const [failed, setFailed] = useState(false);
  const reduceMotion = useReducedMotion();
  useEffect(() => { setFailed(false); }, [item.imageUrl]);

  if (failed || !safeImage(item.imageUrl) || !positions.includes(item.position)) return null;

  const pace = clamp(speed, .5, 2, 1);
  const animation = reduceMotion
    ? { x: 0, y: 0, rotate: 0 }
    : target === 'header'
      ? { x: [-6, 6, -6], y: [0, -2, 0], rotate: [-1, 1, -1] }
      : { x: [0, 2, 0], y: [0, -10, 0], rotate: [-.8, .8, -.8] };
  return (
    <div
      className={`truee-festival-image-slot absolute max-w-[42%] w-[var(--festival-mobile-width)] md:w-[var(--festival-width)] ${positionClasses[item.position]}${item.showOnMobile === false ? ' hidden md:block' : ''}`}
      data-festival-image-target={target}
      style={{
        '--festival-width': `${clamp(item.width, 24, 500, 140)}px`,
        '--festival-mobile-width': `${clamp(item.mobileWidth, 24, 200, 64)}px`,
      }}
    >
      <motion.img
        src={item.imageUrl} alt="" aria-hidden="true" draggable={false} decoding="async"
        onError={() => setFailed(true)} initial={false} animate={animation}
        transition={reduceMotion ? { duration: 0 } : {
          duration: (target === 'header' ? 4.5 : 4.8) / pace,
          repeat: Infinity, ease: 'easeInOut',
        }}
        className="truee-festival-image static m-0 block h-auto w-full max-w-full border-0 p-0 object-contain"
        style={{
          opacity: clamp(item.opacity, 0, 100, 100) / 100,
          transformOrigin: target === 'header' ? '50% 65%' : '50% 90%',
        }}
      />
    </div>
  );
}

export function DecorationLayer({ decorations = [], animation, target, festivalName = '' }) {
  const items = Array.isArray(decorations) ? decorations : [];
  const targetItems = items.filter(item =>
    item?.target === target && item.enabled !== false &&
    safeImage(item.imageUrl) && positions.includes(item.position)
  );
  if (!targetItems.length && !isFestivalAnimationEnabled(animation, target)) return null;
  const isNewYear = /new[\s-]*year/i.test(festivalName);
  return (
    <div className="truee-festival-layer pointer-events-none absolute inset-0 z-[35] select-none overflow-hidden"
      data-festival-style={isNewYear ? 'midnight-gold' : 'default'}
      data-festival-target={target}
      aria-hidden="true"
    >
      <FestivalAnimation
        settings={animation}
        target={target}
        sleighImageUrl={animation?.santaImageUrl ||
          items.find(item => item?.target === 'header' && item.enabled !== false && safeImage(item.imageUrl))?.imageUrl || ''}
      />
      {targetItems.map((item, index) => (
        <DecorationImage key={`${item.imageUrl}:${index}`} item={item} target={target} speed={animation?.speed} />
      ))}
    </div>
  );
}

export default function FestivalDecorations({ target }) {
  const theme = useActiveFestivalTheme();
  if (!isActiveNow(theme) || !['hero', 'header'].includes(target)) return null;
  return <DecorationLayer decorations={theme.decorations} animation={theme.animation}
    festivalName={theme.festivalName} target={target} />;
}
