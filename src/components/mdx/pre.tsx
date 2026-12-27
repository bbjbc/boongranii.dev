'use client';

import { useRef, useState } from 'react';
import { IoCheckmarkDoneOutline, IoClipboardOutline } from 'react-icons/io5';
import { cn } from '@/utils/cn';
import Button from '../ui/button';

interface PreProps extends React.HTMLAttributes<HTMLPreElement> {
  children?: React.ReactNode;
}

const Pre = ({ children, ...props }: PreProps) => {
  const preRef = useRef<HTMLPreElement>(null);
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    const text = preRef.current?.textContent;
    await navigator.clipboard.writeText(text || '');

    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="group relative">
      <Button
        onClick={handleCopy}
        variant="outline"
        aria-label="코드 복사"
        icon={
          isCopied ? (
            <span className="flex items-center gap-1 text-accent-strong">
              <span className="text-xs">Copied</span>
              <IoCheckmarkDoneOutline />
            </span>
          ) : (
            <IoClipboardOutline />
          )
        }
        className={cn(
          'absolute top-3 right-3 bg-canvas/80 opacity-0 backdrop-blur group-hover:opacity-100 focus-visible:opacity-100',
          isCopied && 'opacity-100',
        )}
      />
      <pre ref={preRef} {...props}>
        {children}
      </pre>
    </div>
  );
};

export default Pre;
