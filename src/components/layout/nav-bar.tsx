'use client';

import { usePathname } from 'next/navigation';
import { useLayoutEffect, useRef, useState } from 'react';
import { useScrollVisibility } from '@/hooks/use-scroll-visibility';
import { cn } from '@/utils/cn';
import { ROUTER_PATH } from '../../constants/path';
import ThemeToggle from '../actions/theme-toggle';
import TransitionLink from './transition-link';

const links = [
  { label: ROUTER_PATH.HOME.LABEL, path: ROUTER_PATH.HOME.PATH },
  { label: ROUTER_PATH.POSTS.LABEL, path: ROUTER_PATH.POSTS.PATH },
  { label: ROUTER_PATH.NOTES.LABEL, path: ROUTER_PATH.NOTES.PATH },
];

interface Indicator {
  left: number;
  width: number;
}

const NavBar = () => {
  const pathname = usePathname();
  const { isVisible } = useScrollVisibility({});
  const linkRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());
  const [indicator, setIndicator] = useState<Indicator | null>(null);

  const isActiveLink = (path: string) => {
    // 홈만 완전 일치, 나머지는 상세 페이지까지 활성 처리
    if (path === ROUTER_PATH.HOME.PATH) {
      return pathname === path;
    }

    return pathname.startsWith(path);
  };

  const activePath = links.find(link => isActiveLink(link.path))?.path;

  // 활성 링크 위치로 pill 배경을 미끄러지듯 옮긴다
  useLayoutEffect(() => {
    const element = activePath ? linkRefs.current.get(activePath) : undefined;
    setIndicator(
      element ? { left: element.offsetLeft, width: element.offsetWidth } : null,
    );
  }, [activePath]);

  return (
    <nav
      style={{ viewTransitionName: 'site-header' }}
      className={cn(
        'fixed top-0 right-0 left-0 z-10 bg-canvas/80 px-4 backdrop-blur-xl transition-transform duration-300 ease-soft',
        isVisible ? 'translate-y-0' : '-translate-y-full',
      )}
    >
      <div className="container flex items-center justify-between py-4">
        <div className="relative flex items-center gap-1 sm:-ml-3">
          {indicator && (
            <span
              aria-hidden="true"
              className="absolute inset-y-0 rounded-lg bg-surface-strong transition-[left,width] duration-300 ease-soft"
              style={{ left: indicator.left, width: indicator.width }}
            />
          )}
          {links.map(link => (
            <TransitionLink
              key={link.path}
              ref={node => {
                if (node) linkRefs.current.set(link.path, node);
                else linkRefs.current.delete(link.path);
              }}
              href={link.path}
              aria-current={isActiveLink(link.path) ? 'page' : undefined}
              className={cn(
                'relative rounded-lg px-3 py-1.5 text-[0.9375rem] transition-colors duration-200',
                isActiveLink(link.path)
                  ? 'font-semibold text-strong'
                  : 'text-muted hover:text-strong',
              )}
            >
              {link.label}
            </TransitionLink>
          ))}
        </div>
        <ThemeToggle />
      </div>
    </nav>
  );
};

export default NavBar;
