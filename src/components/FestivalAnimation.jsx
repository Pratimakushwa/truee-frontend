import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

export default function FestivalAnimation({
  settings,
  target,
  sleighImageUrl,
}) {
  const ref = useRef(null);

  const [paused, setPaused] = useState(false);
  const [failedImage, setFailedImage] = useState(null);

  // Admin ki uploaded image ko priority milegi.
  // Khaali hone par parent se bheji navbar wali image use hogi.
  const santaSource = useMemo(() => {
    const candidates = [
      settings?.santaImageUrl,
      sleighImageUrl,
    ];

    for (const candidate of candidates) {
      if (
        typeof candidate !== 'string' ||
        !candidate.trim()
      ) {
        continue;
      }

      try {
        const url = new URL(candidate.trim());

        if (
          url.protocol === 'https:' &&
          !url.username &&
          !url.password
        ) {
          return url.href;
        }
      } catch {
        // Invalid image URL.
      }
    }

    return '';
  }, [settings?.santaImageUrl, sleighImageUrl]);

  const enabled =
    settings?.enabled === true &&
    ['snow', 'sparkles', 'confetti'].includes(
      settings.type
    ) &&
    (
      settings.target === target ||
      settings.target === 'both'
    );

  const count = Math.round(
    Math.max(
      10,
      Math.min(
        80,
        Number(settings?.density) || 35
      )
    )
  );

  const speed = Math.max(
    0.5,
    Math.min(
      2,
      Number(settings?.speed) || 1
    )
  );

  const particles = useMemo(
    () =>
      Array.from(
        { length: count },
        (_, i) => {
          const random = (n) => {
            const x =
              Math.sin(
                (i + 1) * 91.71 +
                  n * 37.29
              ) * 43758.5453;

            return x - Math.floor(x);
          };

          return {
            x: random(1) * 100,
            y: random(2) * 100,
            size: 2 + random(3) * 5,
            drift: -50 + random(4) * 100,
            duration: 7 + random(5) * 9,
            delay: random(6),
            opacity: 0.25 + random(7) * 0.55,

            color: [
              '#EAC36B',
              '#E45C70',
              '#83D4BE',
              '#C6ADFC',
              '#FFF1B8',
            ][i % 5],
          };
        }
      ),
    [count]
  );

  useEffect(() => {
    if (!enabled || !ref.current) return;

    const element = ref.current;
    let inView = true;

    const updatePause = () => {
      setPaused(document.hidden || !inView);
    };

    const measure = () => {
      const rect = element.getBoundingClientRect();

      element.style.setProperty(
        '--festival-fall-height',
        `${Math.max(rect.height, 40) + 40}px`
      );

      element.style.setProperty(
        '--festival-travel-width',
        `${Math.max(rect.width, 100) + 500}px`
      );
    };

    measure();

    const resize =
      typeof window.ResizeObserver === 'function'
        ? new window.ResizeObserver(measure)
        : null;

    resize?.observe(element);

    const intersection =
      typeof window.IntersectionObserver === 'function'
        ? new window.IntersectionObserver((entries) => {
            inView =
              entries[0]?.isIntersecting !== false;

            updatePause();
          })
        : null;

    intersection?.observe(element);

    document.addEventListener(
      'visibilitychange',
      updatePause
    );

    window.addEventListener('resize', measure);

    updatePause();

    return () => {
      resize?.disconnect();
      intersection?.disconnect();

      document.removeEventListener(
        'visibilitychange',
        updatePause
      );

      window.removeEventListener('resize', measure);
    };
  }, [enabled, target]);

  if (!enabled) return null;

  return (
    <div
      ref={ref}
      data-festival-animation={settings.type}
      aria-hidden="true"
      className={`truee-festival-animation truee-festival-effect-${settings.type} truee-festival-animation-${target}${
        settings.showOnMobile === false
          ? ' truee-festival-animation-desktop'
          : ''
      }`}
      style={{
        '--festival-play-state':
          paused ? 'paused' : 'running',

        '--festival-sleigh-duration':
          `${24 / speed}s`,
      }}
    >
      {particles.map((particle, index) => {
        const duration =
          (
            settings.type === 'sparkles'
              ? particle.duration / 2
              : particle.duration
          ) / speed;

        return (
          <span
            key={index}
            className="truee-festival-particle"
            style={{
              left: `${particle.x}%`,

              top:
                settings.type === 'sparkles'
                  ? `${particle.y}%`
                  : '-18px',

              width: `${particle.size}px`,

              height: `${
                settings.type === 'confetti'
                  ? particle.size * 1.8
                  : particle.size
              }px`,

              '--particle-drift':
                `${particle.drift}px`,

              '--particle-opacity':
                particle.opacity,

              '--particle-color':
                settings.type === 'snow'
                  ? '#FFFFFF'
                  : settings.type === 'sparkles'
                    ? '#F3CF78'
                    : particle.color,

              animationDuration: `${duration}s`,

              animationDelay:
                `${-particle.delay * duration}s`,
            }}
          />
        );
      })}

      {settings.type === 'snow' &&
        settings.santa === true &&
        santaSource &&
        failedImage !== santaSource && (
          <div
            className="truee-festival-sleigh"
            data-festival-santa="true"
          >
            <img
              key={santaSource}
              src={santaSource}
              alt=""
              aria-hidden="true"
              draggable={false}
              decoding="async"
              onError={() => setFailedImage(santaSource)}
              style={{
                display: 'block',
                width: '100%',
                height: 'auto',
                objectFit: 'contain',
                pointerEvents: 'none',
                userSelect: 'none',
              }}
            />
          </div>
        )}
    </div>
  );
}