"use client";

import { useApplicationStore } from "@/store/applicationStore";
import { TemplatePreview } from "./TemplatePreview";

interface LivePreviewProps {
  zoom: number;
}

export function LivePreview({ zoom }: LivePreviewProps) {
  const personalData = useApplicationStore((s) => s.personalData);
  const layoutConfig = useApplicationStore((s) => s.layoutConfig);

  const displayName =
    personalData.firstName || personalData.lastName
      ? `${personalData.firstName} ${personalData.lastName}`.trim()
      : "Max Mustermann";

  const displayAddress =
    personalData.address.city
      ? `${personalData.address.street ? personalData.address.street + ", " : ""}${personalData.address.zip} ${personalData.address.city}`
      : "Musterstraße 1, 12345 Berlin";

  const displayEmail = personalData.email || "max@beispiel.de";
  const displayPhone = personalData.phone || "0170 1234567";

  const pc = layoutConfig.primaryColor;
  const sc = layoutConfig.secondaryColor;
  const isMinimal = layoutConfig.headerStyle === "minimal";
  const isCentered = layoutConfig.headerStyle === "centered";
  const showPhoto = layoutConfig.showPhoto;
  const photoLeft = layoutConfig.photoPosition === "top-left";

  const baseFontSize = (layoutConfig.fontSize / 12) * 7;

  const data = { displayName, displayAddress, displayEmail, displayPhone, pc, sc, isMinimal, isCentered, showPhoto, photoLeft };

  return (
    <div
      className="bg-white shadow-xl rounded-sm overflow-hidden border border-gray-200 origin-top-left"
      style={{
        width: 298,
        height: 421,
        transform: `scale(${zoom / 100})`,
        fontFamily: layoutConfig.fontFamily,
        fontSize: `${baseFontSize}px`,
      }}
    >
      {layoutConfig.templateId === "creative" ? (
        <TemplatePreview template={layoutConfig.templateId} data={data} />
      ) : (
        <div className="flex h-full">{<TemplatePreview template={layoutConfig.templateId} data={data} />}</div>
      )}
    </div>
  );
}
