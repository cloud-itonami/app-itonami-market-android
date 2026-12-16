export const REPO_FULL_NAME = "cloud-itonami/app-itonami-market-android" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-market-android-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamimarketkansei" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMarketAndroid" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Market Kansei Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Itonami Market Android application covering pool-pair definitions, block verification, consent grants, disabled-feature tracking, and deploy-gate checks." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiMarketKanseiToRepositoryAnchor",
    "fromObject": "PoolPairDefinition",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiMarketKanseiToCanonicalParent",
    "fromObject": "PoolPairDefinition",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-market-kansei-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PoolPairDefinition": "entityId",
  "KanseiBlockRecord": "entityId",
  "KotobaConsentGrant": "entityId",
  "DisabledFeatureEntry": "entityId",
  "DeployGateCheck": "entityId",
  "ProtocolMessage": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-pool-pair": {
    "objectType": "PoolPairDefinition",
    "primaryKey": "entityId"
  },
  "revoke-consent-grant": {
    "objectType": "KotobaConsentGrant",
    "primaryKey": "entityId"
  },
  "run-deploy-gate": {
    "objectType": "DeployGateCheck",
    "primaryKey": "entityId"
  },
  "toggle-disabled-feature": {
    "objectType": "DisabledFeatureEntry",
    "primaryKey": "entityId"
  },
  "verify-block-digest": {
    "objectType": "KanseiBlockRecord",
    "primaryKey": "entityId"
  },
  "acknowledge-protocol-message": {
    "objectType": "ProtocolMessage",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
