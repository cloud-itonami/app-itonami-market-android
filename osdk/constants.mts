export const REPO_FULL_NAME = "cloud-itonami/app-itonami-market-android" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-market-android-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamimarketkansei" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMarketAndroid" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Market Kansei" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Itonami market Android application that verifies Awai FS blocks via SHA-256, tracks Uniswap v3 pool data, and enforces Kotoba broker consent before any external data retrieval." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-market-kansei-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KanseiBlockRecord": "entityId",
  "PoolPairDefinition": "entityId",
  "KotobaConsentGrant": "entityId",
  "DisabledFeatureEntry": "entityId",
  "DeployGateCheck": "entityId",
  "ProtocolMessage": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-block-digest": {
    "objectType": "KanseiBlockRecord",
    "primaryKey": "entityId"
  },
  "revoke-consent-grant": {
    "objectType": "KotobaConsentGrant",
    "primaryKey": "entityId"
  },
  "toggle-disabled-feature": {
    "objectType": "DisabledFeatureEntry",
    "primaryKey": "entityId"
  },
  "run-deploy-gate": {
    "objectType": "DeployGateCheck",
    "primaryKey": "entityId"
  },
  "register-pool-pair": {
    "objectType": "PoolPairDefinition",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
