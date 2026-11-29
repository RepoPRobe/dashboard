import fs from "node:fs";
import path from "node:path";

export type LegalDocumentName =
  | "privacy-policy"
  | "terms-of-service";

export function readLegalDocument(name: LegalDocumentName): string {
  const candidates = [
    path.resolve(process.cwd(), "..", "legal"),
    path.resolve(process.cwd(), "legal"),
  ];
  const legalDirectory = candidates.find((candidate) =>
    fs.existsSync(path.join(candidate, `${name}.md`)),
  );

  if (!legalDirectory) {
    throw new Error(`Legal document not found: ${name}.md`);
  }

  return fs.readFileSync(path.join(legalDirectory, `${name}.md`), "utf8");
}
