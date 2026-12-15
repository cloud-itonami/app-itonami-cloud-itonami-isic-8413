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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8413 under ADR-2608130100 and ADR-0093.",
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

export const objRegistrationRecord = defineObject({
  apiName: "RegistrationRecord",
  displayName: "Business Registration Record",
  pluralDisplayName: "Business Registration Records",
  description: "A verified business registration entry submitted to the regulatory office for intake and record-keeping.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    businessName: str(),
    registrationNumber: str(),
    incorporationDate: ts(),
    verificationStatus: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPermitApplication = defineObject({
  apiName: "PermitApplication",
  displayName: "Permit Application",
  pluralDisplayName: "Permit Applications",
  description: "An application for a business permit submitted for documentation and administrative processing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicationType: str(),
    submittedDate: ts(),
    processingStage: str(),
    documentCount: int(),
    isComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEconomicDataEntry = defineObject({
  apiName: "EconomicDataEntry",
  displayName: "Economic Data Entry",
  pluralDisplayName: "Economic Data Entrys",
  description: "A collected economic statistics data point logged for regulatory data integrity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dataCategory: str(),
    reportedValue: dbl(),
    reportingPeriod: str(),
    collectedAt: ts(),
    isFlaggedForReview: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceComplaint = defineObject({
  apiName: "ComplianceComplaint",
  displayName: "Compliance Complaint",
  pluralDisplayName: "Compliance Complaints",
  description: "A business compliance complaint received and escalated through the regulatory support workflow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    complaintType: str(),
    filedDate: ts(),
    escalationLevel: int(),
    severityScore: dbl(),
    isOpen: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditTrailEntry = defineObject({
  apiName: "AuditTrailEntry",
  displayName: "Audit Trail Entry",
  pluralDisplayName: "Audit Trail Entrys",
  description: "An immutable audit log entry recording an administrative action for compliance documentation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorId: str(),
    occurredAt: ts(),
    payloadHash: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A governance policy defining the scope, boundaries, and constraints for the regulated actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    scopeDescription: str(),
    forbiddenOperations: str(),
    enforcementLevel: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRegistrationHasPermitApplication = defineLink({
  apiName: "registrationHasPermitApplication",
  one: {
    object: objRegistrationRecord,
    metadata: {
      apiName: "permitApplications",
      displayName: "permitApplications",
      pluralDisplayName: "permitApplications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPermitApplication,
    metadata: {
      apiName: "registrationRecord",
      displayName: "registrationRecord",
      pluralDisplayName: "registrationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistrationHasEconomicData = defineLink({
  apiName: "registrationHasEconomicData",
  one: {
    object: objRegistrationRecord,
    metadata: {
      apiName: "economicDataEntries",
      displayName: "economicDataEntries",
      pluralDisplayName: "economicDataEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEconomicDataEntry,
    metadata: {
      apiName: "registrationRecord",
      displayName: "registrationRecord",
      pluralDisplayName: "registrationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplaintReferencesRegistration = defineLink({
  apiName: "complaintReferencesRegistration",
  one: {
    object: objComplianceComplaint,
    metadata: {
      apiName: "relatedComplaints",
      displayName: "relatedComplaints",
      pluralDisplayName: "relatedComplaints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegistrationRecord,
    metadata: {
      apiName: "complaint",
      displayName: "complaint",
      pluralDisplayName: "complaint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditTrailCoversEntity = defineLink({
  apiName: "auditTrailCoversEntity",
  one: {
    object: objAuditTrailEntry,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegistrationRecord,
    metadata: {
      apiName: "auditTrailEntry",
      displayName: "auditTrailEntry",
      pluralDisplayName: "auditTrailEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorPolicyGovernsActor = defineLink({
  apiName: "governorPolicyGovernsActor",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "governedAuditEntries",
      displayName: "governedAuditEntries",
      pluralDisplayName: "governedAuditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditTrailEntry,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyRegistration = defineCreateObjectAction({
  objectType: objRegistrationRecord,
  apiName: "verify-registration",
  displayName: "Verify Registration",
  description: "Marks a business registration record as verified after document review and identity checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    businessName: reqStr(),
    registrationNumber: reqStr(),
    incorporationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIntakePermitApplication = defineCreateObjectAction({
  objectType: objPermitApplication,
  apiName: "intake-permit-application",
  displayName: "Intake Permit Application",
  description: "Accepts a new permit application into the processing queue and logs the intake event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicationType: reqStr(),
    submittedDate: reqTs(),
    processingStage: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogEconomicData = defineCreateObjectAction({
  objectType: objEconomicDataEntry,
  apiName: "log-economic-data",
  displayName: "Log Economic Data",
  description: "Records a new economic statistics data point and flags anomalies for review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dataCategory: reqStr(),
    reportedValue: reqDbl(),
    reportingPeriod: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateComplaint = defineCreateObjectAction({
  objectType: objComplianceComplaint,
  apiName: "escalate-complaint",
  displayName: "Escalate Complaint",
  description: "Increases the escalation level of a compliance complaint and notifies the governor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    complaintType: reqStr(),
    filedDate: reqTs(),
    escalationLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditEntry = defineCreateObjectAction({
  objectType: objAuditTrailEntry,
  apiName: "seal-audit-entry",
  displayName: "Seal Audit Entry",
  description: "Marks an audit trail entry as immutable, preventing further modification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "activate-governor-policy",
  displayName: "Activate Governor Policy",
  description: "Enables a governor policy to enforce scope boundaries and forbidden operations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    scopeDescription: reqStr(),
    forbiddenOperations: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
