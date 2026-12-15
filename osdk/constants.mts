export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kago" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kago-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kagoridedispatch" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKago" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kago Ride-Dispatch Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the kago ride-dispatch platform appview, modeling ride lifecycle, dispatch routing, and operator governance artifacts extracted from the etzhayyim monorepo." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kago-ride-dispatch-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RideRequest": "entityId",
  "DriverUnit": "entityId",
  "DispatchRoute": "entityId",
  "ServiceManifest": "entityId",
  "AppviewArtifact": "entityId",
  "OperatorRunbook": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-ride-request": {
    "objectType": "RideRequest",
    "primaryKey": "entityId"
  },
  "dispatch-driver-to-route": {
    "objectType": "DispatchRoute",
    "primaryKey": "entityId"
  },
  "cancel-ride-request": {
    "objectType": "RideRequest",
    "primaryKey": "entityId"
  },
  "register-driver-unit": {
    "objectType": "DriverUnit",
    "primaryKey": "entityId"
  },
  "verify-operator-runbook": {
    "objectType": "OperatorRunbook",
    "primaryKey": "entityId"
  },
  "migrate-appview-artifact": {
    "objectType": "AppviewArtifact",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
