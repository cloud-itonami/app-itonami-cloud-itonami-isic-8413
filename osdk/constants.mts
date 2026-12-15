export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8413" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-841-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.economyregulationcomplianceadmin" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8413" as const;
export const ONTOLOGY_DISPLAY_NAME = "Economic Regulation & Compliance Administration" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 8413: administrative support operations covering business registration verification, permit intake, economic data collection, complaint escalation, and audit trail under a gove" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/economy-regulation-compliance-admin-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegistrationRecord": "entityId",
  "PermitApplication": "entityId",
  "EconomicDataEntry": "entityId",
  "ComplianceComplaint": "entityId",
  "AuditTrailEntry": "entityId",
  "GovernorPolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-registration": {
    "objectType": "RegistrationRecord",
    "primaryKey": "entityId"
  },
  "intake-permit-application": {
    "objectType": "PermitApplication",
    "primaryKey": "entityId"
  },
  "log-economic-data": {
    "objectType": "EconomicDataEntry",
    "primaryKey": "entityId"
  },
  "escalate-complaint": {
    "objectType": "ComplianceComplaint",
    "primaryKey": "entityId"
  },
  "seal-audit-entry": {
    "objectType": "AuditTrailEntry",
    "primaryKey": "entityId"
  },
  "activate-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
