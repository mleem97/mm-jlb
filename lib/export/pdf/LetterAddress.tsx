import ReactPDF from "@react-pdf/renderer";
import type { CoverLetterProps } from "./types";
import type { getPdfFont as getFont } from "@/lib/export/fonts";
import { clStyles } from "./styles/coverLetter";
const { View, Text } = ReactPDF;

export function LetterSender({ personalData, font, fullName }: { personalData: CoverLetterProps["personalData"]; font: ReturnType<typeof getFont>; fullName: string }) {
  return (<View style={{ ...clStyles.senderHeader, fontFamily: font.regular }}>
        <Text>{fullName}</Text>
        {personalData.address.street && <Text>{personalData.address.street}</Text>}
        {(personalData.address.zip || personalData.address.city) && (
          <Text>
            {personalData.address.zip} {personalData.address.city}
          </Text>
        )}
        {personalData.phone && <Text>Tel.: {personalData.phone}</Text>}
        {personalData.email && <Text>E-Mail: {personalData.email}</Text>}
      </View>);
}

export function LetterRecipient({ personalData, font, fullName, jobPosting }: { personalData: CoverLetterProps["personalData"]; font: ReturnType<typeof getFont>; fullName: string; jobPosting: CoverLetterProps["jobPosting"] }) {
  return (<View style={clStyles.addressBlock}>
        <Text style={clStyles.senderSmall}>
          {fullName} • {personalData.address.street} • {personalData.address.zip}{" "}
          {personalData.address.city}
        </Text>
        {jobPosting && (
          <View style={clStyles.recipient}>
            {jobPosting.companyName && (
              <Text style={{ fontFamily: font.bold }}>
                {jobPosting.companyName}
              </Text>
            )}
            {jobPosting.contactPerson && <Text>{jobPosting.contactPerson}</Text>}
            {jobPosting.companyAddress?.street && (
              <Text>{jobPosting.companyAddress.street}</Text>
            )}
            {(jobPosting.companyAddress?.zip || jobPosting.companyAddress?.city) && (
              <Text style={{ fontFamily: font.bold }}>
                {jobPosting.companyAddress?.zip} {jobPosting.companyAddress?.city}
              </Text>
            )}
          </View>
        )}
      </View>);
}
