export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3118" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-311-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.technicaldraftingsupport" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3118" as const;
export const ONTOLOGY_DISPLAY_NAME = "Technical Drafting Support Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 3118 technical drafting practice, modelling drawing artefacts, revisions, specification notes, and governor-gated actor operations under a robotics-first design." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/technical-drafting-support-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TechnicalDrawing": "entityId",
  "DrawingRevision": "entityId",
  "SpecificationNote": "entityId",
  "DraftingActor": "entityId",
  "DraftingGovernor": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "propose-drawing-revision": {
    "objectType": "DrawingRevision",
    "primaryKey": "entityId"
  },
  "approve-revision": {
    "objectType": "DrawingRevision",
    "primaryKey": "entityId"
  },
  "flag-specification-discrepancy": {
    "objectType": "SpecificationNote",
    "primaryKey": "entityId"
  },
  "certify-construction-ready": {
    "objectType": "TechnicalDrawing",
    "primaryKey": "entityId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
