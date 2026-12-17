import {
  useEffect,
  useState,
  useSyncExternalStore,
} from 'react';

import {
  motion,
  useReducedMotion,
} from 'framer-motion';

import api from '../utils/axiosInstance';

import FestivalAnimation from './FestivalAnimation';

import './FestivalDecorations.css';

let currentTheme = null;
let pending = null;
let pollTimer;
let expiryTimer;

const listeners = new Set();

function publish(theme) {
  clearTimeout(expiryTimer);

  currentTheme = theme;

  for (const notify of listeners) {
    notify();
  }

  if (theme?.endDate) {
    const remaining =
      new Date(theme.endDate).getTime() -
      Date.now();

    if (
      remaining > 0 &&
      remaining < 2147483647
    ) {
      expiryTimer = setTimeout(
        () => publish(null),
        remaining
      );
    }
  }
}

async function refresh() {
  if (pending) {
    return pending;
  }

  pending = (async () => {
    try {
      const { data } = await api.get(
        '/theme/active'
      );

      if (!data?.success) {
        throw new Error(
          'Theme unavailable.'
        );
      }

      const theme = data.data;

      publish(
        theme?.isActive === true &&
        Array.isArray(theme.decorations)
          ? theme
          : null
      );
    } catch {
      publish(null);
    } finally {
      pending = null;
    }
  })();

  return pending;
}

function onStorage(event) {
  if (
    event.key === 'truee-theme-updated'
  ) {
    void refresh();
  }
}

function onVisibility() {
  if (
    document.visibilityState === 'visible'
  ) {
    void refresh();
  }
}

function subscribe(notify) {
  listeners.add(notify);

  if (listeners.size === 1) {
    void refresh();

    pollTimer = setInterval(() => {
      if (
        document.visibilityState ===
        'visible'
      ) {
        void refresh();
      }
    }, 30000);

    window.addEventListener(
      'truee-theme-updated',
      refresh
    );

    window.addEventListener(
      'storage',
      onStorage
    );

    document.addEventListener(
      'visibilitychange',
      onVisibility
    );
  }

  return () => {
    listeners.delete(notify);

    if (!listeners.size) {
      clearInterval(pollTimer);
      clearTimeout(expiryTimer);

      window.removeEventListener(
        'truee-theme-updated',
        refresh
      );

      window.removeEventListener(
        'storage',
        onStorage
      );

      document.removeEventListener(
        'visibilitychange',
        onVisibility
      );

      currentTheme = null;
    }
  };
}

const snapshot = () => currentTheme;
const serverSnapshot = () => null;

const positions = [
  'top-left',
  'top-center',
  'top-right',
  'bottom-left',
  'bottom-center',
  'bottom-right',
];

function safeImage(value) {
  try {
    const url = new URL(value);

    return (
      url.protocol === 'https:' &&
      !url.username &&
      !url.password
    );
  } catch {
    return false;
  }
}

function DecorationImage({
  item,
  target,
  speed = 1,
}) {
  const [failed, setFailed] =
    useState(false);

  const reduceMotion =
    useReducedMotion();

  useEffect(() => {
    setFailed(false);
  }, [item.imageUrl]);

  if (
    failed ||
    !safeImage(item.imageUrl) ||
    !positions.includes(item.position)
  ) {
    return null;
  }

  const pace = Math.min(
    2,
    Math.max(
      0.5,
      Number(speed) || 1
    )
  );

  const animation = reduceMotion
    ? {
        x: 0,
        y: 0,
        rotate: 0,
      }
    : target === 'header'
      ? {
          x: [-6, 6, -6],
          y: [0, -2, 0],
          rotate: [-1, 1, -1],
        }
      : {
          x: [0, 2, 0],
          y: [0, -10, 0],
          rotate: [-0.8, 0.8, -0.8],
        };

  return (
    <div
      className={`truee-festival-image-slot truee-festival-${item.position}${
        item.showOnMobile === false
          ? ' truee-festival-desktop-only'
          : ''
      }`}
      data-festival-image-target={target}
      style={{
        '--festival-width': `${
          Math.min(
            500,
            Math.max(
              24,
              Number(item.width) || 140
            )
          )
        }px`,

        '--festival-mobile-width': `${
          Math.min(
            200,
            Math.max(
              24,
              Number(item.mobileWidth) || 64
            )
          )
        }px`,
      }}
    >
      <motion.img
        src={item.imageUrl}
        alt=""
        aria-hidden="true"
        draggable={false}
        decoding="async"
        onError={() =>
          setFailed(true)
        }
        initial={false}
        animate={animation}
        transition={
          reduceMotion
            ? {
                duration: 0,
              }
            : {
                duration:
                  (
                    target === 'header'
                      ? 4.5
                      : 4.8
                  ) / pace,

                repeat: Infinity,
                ease: 'easeInOut',
              }
        }
        className="truee-festival-image"
        style={{
          opacity:
            Math.min(
              100,
              Math.max(
                10,
                Number(item.opacity) ||
                  100
              )
            ) / 100,

          transformOrigin:
            target === 'header'
              ? '50% 65%'
              : '50% 90%',
        }}
      />
    </div>
  );
}

export function DecorationLayer({
  decorations = [],
  animation,
  target,
}) {
  return (
    <div
      className="truee-festival-layer"
      aria-hidden="true"
    >
     <FestivalAnimation
  settings={animation}
  target={target}
  sleighImageUrl={
    animation?.santaImageUrl ||
    decorations.find(
      (item) => item.target === 'header'
    )?.imageUrl ||
    ''
  }
/>

      {decorations
        .filter(
          (item) =>
            item.target === target
        )
        .map((item, index) => (
          <DecorationImage
            key={`${item.imageUrl}:${index}`}
            item={item}
            target={target}
            speed={animation?.speed}
          />
        ))}
    </div>
  );
}

export default function FestivalDecorations({
  target,
}) {
  const theme =
    useSyncExternalStore(
      subscribe,
      snapshot,
      serverSnapshot
    );

  if (
    !theme ||
    !['hero', 'header'].includes(target)
  ) {
    return null;
  }

  const now = Date.now();

  if (
    (
      theme.startDate &&
      new Date(
        theme.startDate
      ).getTime() > now
    ) ||
    (
      theme.endDate &&
      new Date(
        theme.endDate
      ).getTime() <= now
    )
  ) {
    return null;
  }

  return (
    <DecorationLayer
      decorations={theme.decorations}
      animation={theme.animation}
      target={target}
    />
  );
}