"use client";

import { useState, useEffect, useCallback } from "react";
import { Input } from "@/components/ui/input";

type Props = Omit<React.ComponentProps<typeof Input>, "value" | "onChange"> & {
  value: string;
  onValueChange: (value: string) => void;
};

export function DebouncedInput({ value, onValueChange, ...props }: Props) {
  const [local, setLocal] = useState(value);

  useEffect(() => {
    setLocal(value);
  }, [value]);

  const flush = useCallback(() => {
    onValueChange(local);
  }, [local, onValueChange]);

  return (
    <Input
      {...props}
      value={local}
      onChange={(e) => setLocal(e.target.value)}
      onBlur={flush}
    />
  );
}
