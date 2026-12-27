'use client';

import { useTheme } from 'next-themes';
import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { IoMoonOutline, IoSunnyOutline } from 'react-icons/io5';

import Button from '../ui/button';

const ThemeToggle = () => {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const transitionRef = useRef<ViewTransition>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <span className="size-9" aria-hidden="true" />;

  const isDark = resolvedTheme === 'dark';

  const handleToggle = () => {
    const nextTheme = isDark ? 'light' : 'dark';
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (reduceMotion || !document.startViewTransition) {
      setTheme(nextTheme);
      return;
    }

    // 색은 한 번에 바꾸고, 바뀐 화면을 이전 화면 위로 서서히 띄운다 (globals.css의 theme 타입)
    const root = document.documentElement;
    root.classList.add('theme-switching');

    try {
      const transition = document.startViewTransition({
        update: () => flushSync(() => setTheme(nextTheme)),
        types: ['theme'],
      });
      transitionRef.current = transition;
      transition.ready.catch(() => {});
      transition.finished.finally(() => {
        // 연달아 누르면 앞선 전환이 먼저 끝나므로, 마지막 전환만 정리한다
        if (transitionRef.current !== transition) return;
        root.classList.remove('theme-switching');
      });
    } catch {
      // types 옵션을 지원하지 않는 브라우저는 전환 없이 바로 바꾼다
      root.classList.remove('theme-switching');
      setTheme(nextTheme);
    }
  };

  return (
    <Button
      onClick={handleToggle}
      aria-label={isDark ? '라이트 모드로 전환' : '다크 모드로 전환'}
      className="size-9"
      icon={isDark ? <IoSunnyOutline size={18} /> : <IoMoonOutline size={18} />}
    />
  );
};

export default ThemeToggle;
