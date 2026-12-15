import { useCallback, useEffect, useRef, useState } from "react";
import type { Area, Point } from "react-easy-crop";
import { getCroppedImg } from "@/lib/utils/cropImage";

export function usePhotoCrop(imageSrc: string, onComplete: (image: string) => void) {
  const [crop, setCrop] = useState<Point>({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [cropShape, setCropShape] = useState<"rect" | "round">("rect");
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [failed, setFailed] = useState(false);
  const active = useRef(true);
  useEffect(() => {
    active.current = true;
    return () => { active.current = false; };
  }, []);
  const onCropComplete = useCallback((_area: Area, pixels: Area) => { setCroppedAreaPixels(pixels); }, []);
  const reset = () => { setCrop({ x: 0, y: 0 }); setZoom(1); setRotation(0); setFailed(false); };
  const save = async () => {
    if (!croppedAreaPixels || isProcessing) return;
    setIsProcessing(true);
    setFailed(false);
    try {
      const image = await getCroppedImg(imageSrc, croppedAreaPixels, rotation);
      if (active.current) onComplete(image);
    } catch {
      if (active.current) setFailed(true);
    } finally {
      if (active.current) setIsProcessing(false);
    }
  };
  return { crop, setCrop, zoom, setZoom, rotation, setRotation, cropShape, setCropShape,
    croppedAreaPixels, onCropComplete, isProcessing, failed, reset, save };
}
