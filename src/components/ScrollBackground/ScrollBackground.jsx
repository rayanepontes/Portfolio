import { useEffect } from 'react';

const START_COLOR = '#FDB5FF';
const END_COLOR = '#BC39CB';

function interpolateColor(start, end, progress) {
  const startRGB = start.match(/[A-Fa-f0-9]{2}/g).map(
    (value) => parseInt(value, 16)
  );

  const endRGB = end.match(/[A-Fa-f0-9]{2}/g).map(
    (value) => parseInt(value, 16)
  );

  const channels = startRGB.map((channel, index) => {
    return Math.round(
      channel + (endRGB[index] - channel) * progress
    );
  });

  return `rgb(${channels.join(', ')})`;
}

function ScrollBackground() {
  useEffect(() => {
    const html = document.documentElement;
    const themeMeta = document.querySelector(
      'meta[name="theme-color"]'
    );

    let frameId = null;

    function updateBackground() {
      const maxScroll =
        html.scrollHeight - window.innerHeight;

      const progress = maxScroll > 0
        ? Math.min(
            Math.max(window.scrollY / maxScroll, 0),
            1
          )
        : 0;

      const color = interpolateColor(
        START_COLOR,
        END_COLOR,
        progress
      );

      html.style.backgroundColor = color;

      if (themeMeta) {
        themeMeta.content = color;
      }
    }

    function scheduleUpdate() {
      if (frameId !== null) return;

      frameId = requestAnimationFrame(() => {
        frameId = null;
        updateBackground();
      });
    }

    window.addEventListener('scroll', scheduleUpdate, {
      passive: true,
    });

    window.addEventListener('resize', scheduleUpdate);

    const observer = new ResizeObserver(scheduleUpdate);

    observer.observe(document.body);

    updateBackground();

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);

      observer.disconnect();

      if (frameId !== null) {
        cancelAnimationFrame(frameId);
      }

      html.style.backgroundColor = '';

      if (themeMeta) {
        themeMeta.content = START_COLOR;
      }
    };
  }, []);

  return null;
}

export default ScrollBackground;
