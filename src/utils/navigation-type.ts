export type NavigationType = 'nav-forward' | 'nav-back' | 'nav-tab';

const depthOf = (path: string) => path.split('/').filter(Boolean).length;

/**
 * 경로 깊이로 이동 방향을 정한다.
 * /posts -> /posts/slug 는 들어감, 그 반대는 나옴, 같은 깊이는 옆으로 이동.
 */
export const getNavigationType = (from: string, to: string): NavigationType => {
  const fromDepth = depthOf(from);
  const toDepth = depthOf(to);

  if (toDepth > fromDepth) return 'nav-forward';
  if (toDepth < fromDepth) return 'nav-back';
  return 'nav-tab';
};
