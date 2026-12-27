import {
  AiOutlineBulb,
  AiOutlineClose,
  AiOutlineInfoCircle,
  AiOutlineWarning,
} from 'react-icons/ai';

/**
 * 타입마다 hue만 다르게 두고, 명도와 채도는 토큰과 같은 규칙으로 맞춘다.
 * 배경은 아주 옅게, 아이콘과 제목만 색을 띤다.
 */
const calloutTypes = {
  note: { icon: AiOutlineInfoCircle, hue: 180 },
  info: { icon: AiOutlineBulb, hue: 250 },
  warning: { icon: AiOutlineWarning, hue: 75 },
  danger: { icon: AiOutlineClose, hue: 25 },
} as const;

type CalloutType = keyof typeof calloutTypes;

interface CalloutProps {
  type?: CalloutType;
  title?: string;
  children?: React.ReactNode;
}

const Callout = ({ type = 'note', title, children }: CalloutProps) => {
  const { icon: Icon, hue } = calloutTypes[type] ?? calloutTypes.note;

  return (
    <aside
      style={{ '--tone-hue': hue } as React.CSSProperties}
      className="my-6 flex gap-3 rounded-card bg-[oklch(0.925_0.028_var(--tone-hue))] p-4 dark:bg-[oklch(0.3_0.028_var(--tone-hue))]"
    >
      <Icon
        size={20}
        className="mt-0.5 shrink-0 text-[oklch(0.5_0.1_var(--tone-hue))] dark:text-[oklch(0.78_0.1_var(--tone-hue))]"
      />
      <div className="min-w-0 flex-1 text-[0.9375rem] leading-relaxed [&_li]:text-[0.9375rem] [&_p]:text-[0.9375rem] [&>p:last-child]:mb-0">
        {title && (
          <p className="mb-1 font-semibold text-[oklch(0.38_0.08_var(--tone-hue))] dark:text-[oklch(0.86_0.08_var(--tone-hue))]">
            {title}
          </p>
        )}
        {children}
      </div>
    </aside>
  );
};

export default Callout;
