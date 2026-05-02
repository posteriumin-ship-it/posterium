import samplePayload from "@/docs/supplier-import-preview-sample.json";
import { OwnerSection, OwnerShell } from "@/components/owner/OwnerShell";
import { SupplierImportPreviewClient } from "@/components/owner/SupplierImportPreviewClient";

export default function OwnerSupplierImportPreviewPage() {
  return (
    <OwnerShell
      title="Supplier import preview"
      description="Paste JSON rows, run the existing preview API, and inspect matching output before any supplier workflow gets persistence or approval actions."
      pathname="/owner/dobavljaci/import-preview"
    >
      <OwnerSection
        title="JSON import preview"
        body="Ovaj ekran samo čita JSON, poziva preview API i prikazuje rezultat. Nema upisa u bazu, nema promene proizvoda i nema approve/reject akcija."
      >
        <SupplierImportPreviewClient
          sampleJson={JSON.stringify(samplePayload, null, 2)}
        />
      </OwnerSection>
    </OwnerShell>
  );
}
