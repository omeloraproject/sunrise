"use client";

import { useEffect, useState } from "react";
import QRCodeGenerator from "qrcode";

export interface QRCodeProps {
  value: string;
  size?: number;
  label?: string;
}

export function QRCode({
  value,
  size = 144,
  label = "Scan this QR code",
}: QRCodeProps) {
  const [image, setImage] = useState("");

  useEffect(() => {
    let active = true;
    setImage("");

    QRCodeGenerator.toDataURL(value, {
      width: size * 2,
      margin: 4,
      errorCorrectionLevel: "M",
    }).then((url) => {
      if (active) setImage(url);
    }).catch(() => {
      if (active) setImage("");
    });

    return () => { active = false; };
  }, [value, size]);

  if (!image) return null;

  return (
    <img
      src={image}
      width={size}
      height={size}
      alt={label}
      className="mx-auto rounded-lg border border-border bg-white"
    />
  );
}
