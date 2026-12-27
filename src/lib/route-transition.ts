import type { NavigationType } from '@/utils/navigation-type';

/** 새 화면을 기다리는 동안 화면이 멈추므로, 이 시간을 넘기면 기다리지 않는다 */
const MAX_WAIT_MS = 400;

let finishPending: (() => void) | null = null;

/** 새 경로가 그려진 뒤 호출해 전환의 "새 화면" 캡처를 진행시킨다 */
export const completeRouteTransition = () => {
  finishPending?.();
  finishPending = null;
};

/**
 * 현재 화면을 캡처한 뒤 navigate()로 이동하고,
 * 새 화면이 그려지면 type에 맞는 전환 애니메이션을 재생한다.
 * (애니메이션은 globals.css 의 :active-view-transition-type 규칙)
 */
export const runRouteTransition = (
  type: NavigationType,
  navigate: () => void,
) => {
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  if (reduceMotion || !document.startViewTransition) {
    navigate();
    return;
  }

  try {
    const transition = document.startViewTransition({
      update: () =>
        new Promise<void>(resolve => {
          finishPending?.();
          finishPending = resolve;
          window.setTimeout(resolve, MAX_WAIT_MS);
          navigate();
        }),
      types: [type],
    });
    // 전환 중에 다시 이동하면 앞선 전환은 취소된다 (오류가 아니다)
    transition.ready.catch(() => {});
  } catch {
    // types 옵션을 지원하지 않는 브라우저는 전환 없이 바로 이동한다
    navigate();
  }
};
