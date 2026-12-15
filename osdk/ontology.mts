import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3118 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTechnicalDrawing = defineObject({
  apiName: "TechnicalDrawing",
  displayName: "Technical Drawing",
  pluralDisplayName: "Technical Drawings",
  description: "A technical drawing artefact prepared by the drafting robot, carrying revision lineage and specification references.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    drawingCode: str(),
    title: str(),
    revisionCount: int(),
    constructionReady: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDrawingRevision = defineObject({
  apiName: "DrawingRevision",
  displayName: "Drawing Revision",
  pluralDisplayName: "Drawing Revisions",
  description: "A single revision cycle applied to a technical drawing, tracked through the governor-gated ledger.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    revisionLabel: str(),
    changeDescription: str(),
    governorApproved: bool(),
    approvedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSpecificationNote = defineObject({
  apiName: "SpecificationNote",
  displayName: "Specification Note",
  pluralDisplayName: "Specification Notes",
  description: "A specification note or discrepancy flag raised by the drafting robot during preparation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    noteText: str(),
    severity: str(),
    resolved: bool(),
    raisedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDraftingActor = defineObject({
  apiName: "DraftingActor",
  displayName: "Drafting Actor",
  pluralDisplayName: "Drafting Actors",
  description: "The autonomous drafting actor that proposes drawing operations under governor supervision.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorLabel: str(),
    active: bool(),
    lastHeartbeat: ts(),
    operationsProposed: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDraftingGovernor = defineObject({
  apiName: "DraftingGovernor",
  displayName: "Technical Drafting Governor",
  pluralDisplayName: "Technical Drafting Governors",
  description: "The independent governor that gates actor-proposed operations and maintains professional control.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorLabel: str(),
    gatingEnabled: bool(),
    decisionsRecorded: int(),
    lastDecisionAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record in the drafting ledger capturing state transitions and governance decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventCode: str(),
    payloadHash: str(),
    immutable: bool(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDrawingHasRevision = defineLink({
  apiName: "drawingHasRevision",
  one: {
    object: objTechnicalDrawing,
    metadata: {
      apiName: "revisions",
      displayName: "revisions",
      pluralDisplayName: "revisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDrawingRevision,
    metadata: {
      apiName: "parentDrawing",
      displayName: "parentDrawing",
      pluralDisplayName: "parentDrawing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDrawingHasSpecificationNote = defineLink({
  apiName: "drawingHasSpecificationNote",
  one: {
    object: objTechnicalDrawing,
    metadata: {
      apiName: "specificationNotes",
      displayName: "specificationNotes",
      pluralDisplayName: "specificationNotes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSpecificationNote,
    metadata: {
      apiName: "parentDrawing",
      displayName: "parentDrawing",
      pluralDisplayName: "parentDrawing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorProposedOperation = defineLink({
  apiName: "actorProposedOperation",
  one: {
    object: objDraftingActor,
    metadata: {
      apiName: "proposedRevisions",
      displayName: "proposedRevisions",
      pluralDisplayName: "proposedRevisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDrawingRevision,
    metadata: {
      apiName: "proposingActor",
      displayName: "proposingActor",
      pluralDisplayName: "proposingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorGatesActor = defineLink({
  apiName: "governorGatesActor",
  one: {
    object: objDraftingGovernor,
    metadata: {
      apiName: "governedActors",
      displayName: "governedActors",
      pluralDisplayName: "governedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDraftingActor,
    metadata: {
      apiName: "governingGovernor",
      displayName: "governingGovernor",
      pluralDisplayName: "governingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerRecordsGovernorDecision = defineLink({
  apiName: "ledgerRecordsGovernorDecision",
  one: {
    object: objDraftingGovernor,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governingGovernor",
      displayName: "governingGovernor",
      pluralDisplayName: "governingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionProposeDrawingRevision = defineCreateObjectAction({
  objectType: objDrawingRevision,
  apiName: "propose-drawing-revision",
  displayName: "Propose Drawing Revision",
  description: "The drafting actor proposes a new revision for a technical drawing, pending governor approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    revisionLabel: reqStr(),
    changeDescription: reqStr(),
    governorApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveRevision = defineCreateObjectAction({
  objectType: objDrawingRevision,
  apiName: "approve-revision",
  displayName: "Approve Revision",
  description: "The Technical Drafting Governor approves a proposed drawing revision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    revisionLabel: reqStr(),
    changeDescription: reqStr(),
    governorApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSpecificationDiscrepancy = defineCreateObjectAction({
  objectType: objSpecificationNote,
  apiName: "flag-specification-discrepancy",
  displayName: "Flag Specification Discrepancy",
  description: "The drafting robot raises a specification discrepancy note against a drawing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    noteText: reqStr(),
    severity: reqStr(),
    resolved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyConstructionReady = defineCreateObjectAction({
  objectType: objTechnicalDrawing,
  apiName: "certify-construction-ready",
  displayName: "Certify Construction Ready",
  description: "Marks a technical drawing as construction-ready, reserved for licensed designer certification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    drawingCode: reqStr(),
    title: reqStr(),
    revisionCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Appends an immutable entry to the drafting audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventCode: reqStr(),
    payloadHash: reqStr(),
    immutable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
