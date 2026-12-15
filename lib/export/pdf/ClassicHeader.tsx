import ReactPDF from "@react-pdf/renderer";
import type { CVProps } from "./types";
import type { createClassicCVStyles } from "./styles/ClassicCV";
const { View, Text, Image } = ReactPDF;
type HeaderProps = CVProps & { s: ReturnType<typeof createClassicCVStyles> };

function MinimalHeader({ state, layout, s }: HeaderProps) {
  const { personalData } = state;
  const photo = layout.showPhoto && personalData.photo;
  return <>
    <View style={{ flex: 1 }}>
      <Text style={{ ...s.name, fontSize: layout.fontSize + 2 }}>{personalData.firstName} {personalData.lastName}</Text>
      <Text style={{ ...s.subtitle, fontSize: layout.fontSize - 2 }}>
        {[personalData.email, personalData.phone, personalData.address.city].filter(Boolean).join(" · ")}
      </Text>
    </View>
    {photo && <Image src={photo} style={{ ...s.photo, width: 50, height: 62, marginLeft: 14 }} />}
  </>;
}

function ContactDetails({ state, layout, s }: HeaderProps) {
  const { personalData } = state;
  const centered = layout.headerStyle === "centered";
  const subtitle = centered ? s.subtitleCenter : s.subtitle;
  return <View style={centered ? undefined : s.headerInfo}>
    <Text style={centered ? s.nameCenter : s.name}>{personalData.firstName} {personalData.lastName}</Text>
    {state.jobPosting?.jobTitle && <Text style={subtitle}>{state.jobPosting.jobTitle}</Text>}
    <Text style={subtitle}>
      {[personalData.email, personalData.phone,
        [personalData.address.street, personalData.address.zip, personalData.address.city].filter(Boolean).join(", "),
      ].filter(Boolean).join("  ·  ")}
    </Text>
    {personalData.linkedInUrl && <Text style={subtitle}>{personalData.linkedInUrl}</Text>}
  </View>;
}

function StandardHeader(props: HeaderProps) {
  const { state, layout, s } = props;
  const photo = layout.showPhoto && state.personalData.photo;
  const left = layout.photoPosition === "top-left";
  const centered = layout.headerStyle === "centered";
  return <>
    {photo && left && !centered && <Image src={photo} style={{ ...s.photo, marginRight: 14 }} />}
    {centered && photo && <Image src={photo} style={s.photoCenter} />}
    <ContactDetails {...props} />
    {photo && !left && !centered && <Image src={photo} style={{ ...s.photo, marginLeft: 14 }} />}
  </>;
}

export function ClassicHeader(props: HeaderProps) {
  const { layout, s } = props;
  const minimal = layout.headerStyle === "minimal";
  const style = minimal ? { ...s.header, borderBottomWidth: 0.5, paddingBottom: 6, marginBottom: 10 }
    : layout.headerStyle === "centered" ? s.headerCenter : s.header;
  return <View style={style}>{minimal ? <MinimalHeader {...props} /> : <StandardHeader {...props} />}</View>;
}
