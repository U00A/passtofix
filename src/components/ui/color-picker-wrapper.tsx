"use client";

import { ColorPicker as RCP, useColor } from "react-color-palette";
import "react-color-palette/css";
import { useEffect } from "react";

interface ColorPickerProps {
    initialColor?: string;
    onChange: (color: string) => void;
}

export function ColorPicker({ initialColor = "#561ecb", onChange }: ColorPickerProps) {
  const [color, setColor] = useColor(initialColor);

  useEffect(() => {
      onChange(color.hex);
  }, [color, onChange]);

  return <RCP color={color} onChange={setColor} height={100} />;
}
