import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPoolPairDefinition = defineObject({
  apiName: "PoolPairDefinition",
  displayName: "Pool Pair Definition",
  pluralDisplayName: "Pool Pair Definitions",
  description: "A Uniswap v3 pool pair (e.g. WETH/USDC) tracked by the market app, identified by factory address, token order, and fee tier.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    factoryAddress: str(),
    tokenA: str(),
    tokenB: str(),
    feeTier: int(),
    tokenAdecimals: int(),
    tokenBdecimals: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKanseiBlockRecord = defineObject({
  apiName: "KanseiBlockRecord",
  displayName: "Kansei Block Record",
  pluralDisplayName: "Kansei Block Records",
  description: "An observed Ethereum block containing Awai FS-compatible raw block data, verified via SHA-256 digest against the published CID.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blockHeight: int(),
    contentId: str(),
    sha256Digest: str(),
    verificationStatus: str(),
    observedAt: ts(),
    sourceFeed: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaConsentGrant = defineObject({
  apiName: "KotobaConsentGrant",
  displayName: "Kotoba Consent Grant",
  pluralDisplayName: "Kotoba Consent Grants",
  description: "A per-user consent grant issued by the Kotoba broker, authorizing specific data egress operations such as Yataverse reads.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    grantedScope: str(),
    grantedAt: ts(),
    revokedAt: ts(),
    isRevoked: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDisabledFeatureEntry = defineObject({
  apiName: "DisabledFeatureEntry",
  displayName: "Disabled Feature Entry",
  pluralDisplayName: "Disabled Feature Entrys",
  description: "A machine-readable entry in disabled-features.json that blocks CI deployment until the feature is re-enabled.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    featureId: str(),
    reason: str(),
    trackingTicket: str(),
    disabledAt: ts(),
    reEnableEligible: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeployGateCheck = defineObject({
  apiName: "DeployGateCheck",
  displayName: "Deploy Gate Check",
  pluralDisplayName: "Deploy Gate Checks",
  description: "A single check executed by scripts/deploy-gate.mjs to determine whether CI may proceed with Pages deployment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkName: str(),
    passed: bool(),
    executedAt: ts(),
    failureMessage: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProtocolMessage = defineObject({
  apiName: "ProtocolMessage",
  displayName: "Protocol Message",
  pluralDisplayName: "Protocol Messages",
  description: "An inter-component message exchanged between the host and guest frames in the Tauri webview, used for market data and consent coordination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    messageType: str(),
    payloadDigest: str(),
    sentAt: ts(),
    isAcknowledged: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPoolPairHasBlockRecord = defineLink({
  apiName: "poolPairHasBlockRecord",
  one: {
    object: objPoolPairDefinition,
    metadata: {
      apiName: "blockRecords",
      displayName: "blockRecords",
      pluralDisplayName: "blockRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKanseiBlockRecord,
    metadata: {
      apiName: "poolPair",
      displayName: "poolPair",
      pluralDisplayName: "poolPair",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConsentGrantAuthorizesEgress = defineLink({
  apiName: "consentGrantAuthorizesEgress",
  one: {
    object: objKotobaConsentGrant,
    metadata: {
      apiName: "authorizedBlockRecords",
      displayName: "authorizedBlockRecords",
      pluralDisplayName: "authorizedBlockRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKanseiBlockRecord,
    metadata: {
      apiName: "authorizingGrant",
      displayName: "authorizingGrant",
      pluralDisplayName: "authorizingGrant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDisabledFeatureBlocksDeployGate = defineLink({
  apiName: "disabledFeatureBlocksDeployGate",
  one: {
    object: objDisabledFeatureEntry,
    metadata: {
      apiName: "blockingChecks",
      displayName: "blockingChecks",
      pluralDisplayName: "blockingChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeployGateCheck,
    metadata: {
      apiName: "blockedFeature",
      displayName: "blockedFeature",
      pluralDisplayName: "blockedFeature",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProtocolMessageCarriesConsent = defineLink({
  apiName: "protocolMessageCarriesConsent",
  one: {
    object: objProtocolMessage,
    metadata: {
      apiName: "relatedConsentGrants",
      displayName: "relatedConsentGrants",
      pluralDisplayName: "relatedConsentGrants",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaConsentGrant,
    metadata: {
      apiName: "carryingMessage",
      displayName: "carryingMessage",
      pluralDisplayName: "carryingMessage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeployGateCheckVerifiesDisabledFeatures = defineLink({
  apiName: "deployGateCheckVerifiesDisabledFeatures",
  one: {
    object: objDeployGateCheck,
    metadata: {
      apiName: "verifiedEntries",
      displayName: "verifiedEntries",
      pluralDisplayName: "verifiedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisabledFeatureEntry,
    metadata: {
      apiName: "verifyingCheck",
      displayName: "verifyingCheck",
      pluralDisplayName: "verifyingCheck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiMarketKanseiToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiMarketKanseiGovernedRecords",
      displayName: "itonamiMarketKanseiGovernedRecords",
      pluralDisplayName: "itonamiMarketKanseiGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPoolPairDefinition,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiMarketKanseiToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiMarketKanseiDomainItems",
      displayName: "itonamiMarketKanseiDomainItems",
      pluralDisplayName: "itonamiMarketKanseiDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPoolPairDefinition,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterPoolPair = defineCreateObjectAction({
  objectType: objPoolPairDefinition,
  apiName: "register-pool-pair",
  displayName: "Register Pool Pair",
  description: "Registers a new Uniswap v3 pool pair by verifying the factory address, token order, and decimals against a confirmed block.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    factoryAddress: reqStr(),
    tokenA: reqStr(),
    tokenB: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeConsentGrant = defineCreateObjectAction({
  objectType: objKotobaConsentGrant,
  apiName: "revoke-consent-grant",
  displayName: "Revoke Consent Grant",
  description: "Revokes an active Kotoba consent grant, setting isRevoked to true and recording the revocation timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    grantedScope: reqStr(),
    grantedAt: reqTs(),
    revokedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunDeployGate = defineCreateObjectAction({
  objectType: objDeployGateCheck,
  apiName: "run-deploy-gate",
  displayName: "Run Deploy Gate",
  description: "Executes the deploy-gate check suite (disabled-features-empty, disclosures-200) and records pass/fail results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkName: reqStr(),
    passed: reqBool(),
    executedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionToggleDisabledFeature = defineCreateObjectAction({
  objectType: objDisabledFeatureEntry,
  apiName: "toggle-disabled-feature",
  displayName: "Toggle Disabled Feature",
  description: "Adds or removes an entry from disabled-features.json, controlling whether CI blocks Pages deployment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    featureId: reqStr(),
    reason: reqStr(),
    trackingTicket: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyBlockDigest = defineCreateObjectAction({
  objectType: objKanseiBlockRecord,
  apiName: "verify-block-digest",
  displayName: "Verify Block Digest",
  description: "Computes SHA-256 of the raw Awai FS block in-browser and compares against the published CID to set verificationStatus.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blockHeight: reqInt(),
    contentId: reqStr(),
    sha256Digest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAcknowledgeProtocolMessage = defineCreateObjectAction({
  objectType: objProtocolMessage,
  apiName: "acknowledge-protocol-message",
  displayName: "Acknowledge Protocol Message",
  description: "Marks a protocol message as acknowledged by the receiving frame, enabling downstream consent or data flow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    messageType: reqStr(),
    payloadDigest: reqStr(),
    sentAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
