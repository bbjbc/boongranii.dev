'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

import {
  completeRouteTransition,
  runRouteTransition,
} from '@/lib/route-transition';
import { getNavigationType } from '@/utils/navigation-type';

/**
 * 1. 경로가 바뀌어 새 화면이 그려지면 진행 중인 페이지 전환을 마무리한다.
 * 2. 브라우저 뒤로/앞으로 가기에도 페이지 전환을 건다.
 *    Next 라우터는 popstate 이동을 View Transition으로 감싸지 않으므로,
 *    popstate를 라우터보다 먼저 받아 현재 화면을 캡처한 뒤
 *    같은 이벤트를 다시 보내 라우터가 이동하게 한다.
 */
const HistoryTransition = () => {
  const pathname = usePathname();
  const pathnameRef = useRef(pathname);

  useEffect(() => {
    pathnameRef.current = pathname;
    completeRouteTransition();
  }, [pathname]);

  useEffect(() => {
    let isReplaying = false;

    const handlePopState = (event: PopStateEvent) => {
      if (isReplaying) return;

      const from = pathnameRef.current;
      const to = window.location.pathname;
      if (from === to) return;

      event.stopImmediatePropagation();
      const { state } = event;

      runRouteTransition(getNavigationType(from, to), () => {
        isReplaying = true;
        window.dispatchEvent(new PopStateEvent('popstate', { state }));
        isReplaying = false;
      });
    };

    // capture로 등록해 Next 라우터의 popstate 핸들러보다 먼저 실행한다
    window.addEventListener('popstate', handlePopState, { capture: true });
    return () =>
      window.removeEventListener('popstate', handlePopState, { capture: true });
  }, []);

  return null;
};

export default HistoryTransition;
