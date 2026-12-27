'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import type { ComponentProps } from 'react';

import { runRouteTransition } from '@/lib/route-transition';
import {
  getNavigationType,
  type NavigationType,
} from '@/utils/navigation-type';

interface TransitionLinkProps extends ComponentProps<typeof Link> {
  href: string;
  /** 생략하면 현재 경로와 href의 깊이로 방향을 정한다 */
  transitionType?: NavigationType;
}

/** 페이지 전환 애니메이션과 함께 이동하는 Link */
const TransitionLink = ({
  href,
  transitionType,
  onNavigate,
  ...props
}: TransitionLinkProps) => {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <Link
      href={href}
      onNavigate={event => {
        onNavigate?.(event);
        if (href === pathname) return;

        event.preventDefault();
        runRouteTransition(
          transitionType ?? getNavigationType(pathname, href),
          () => router.push(href),
        );
      }}
      {...props}
    />
  );
};

export default TransitionLink;
