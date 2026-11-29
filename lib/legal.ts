import fs from "node:fs";
import path from "node:path";

export type LegalDocumentName =
  | "privacy-policy"
  | "terms-of-service";

export function readLegalDocument(name: LegalDocumentName): string {
  const documentPath = path.resolve(
    process.cwd(),
    "legal",
    `${name}.md`,
  );

  if (!fs.existsSync(documentPath)) {
    throw new Error(`Legal document not found: ${name}.md`);
  }

  return fs.readFileSync(documentPath, "utf8");
}
