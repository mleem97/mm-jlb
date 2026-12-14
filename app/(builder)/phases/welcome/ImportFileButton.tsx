import { Button } from "@/components/ui/button";
import { useRef, type ReactNode } from "react";

interface Props {
  label: string;
  accept: string;
  disabled: boolean;
  onFile: (file: File) => void;
  className?: string;
  children: ReactNode;
}

export function ImportFileButton({ label, accept, disabled, onFile, className, children }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  return <>
    <Button onClick={() => inputRef.current?.click()} disabled={disabled} className={className}>{children}</Button>
    <input ref={inputRef} type="file" accept={accept} aria-label={label} disabled={disabled} className="sr-only" tabIndex={-1} onChange={(event) => {
      const file = event.target.files?.item(0);
      event.target.value = "";
      if (file) onFile(file);
    }} />
  </>;
}
