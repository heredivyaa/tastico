import { Section, Grid, ImageBox } from "@/components/admin/ui";

export default function DocumentsDetails({
  documents,
}: {
  documents: any;
}) {
  return (
    <Section title="KYC Documents">
      <Grid>
        <ImageBox
          label="Aadhaar Front"
          url={documents?.aadhaarFront?.url}
        />
        <ImageBox
          label="Aadhaar Back"
          url={documents?.aadhaarBack?.url}
        />
        <ImageBox
          label="Certificate"
          url={documents?.certificationImage?.url}
        />
      </Grid>
    </Section>
  );
}
