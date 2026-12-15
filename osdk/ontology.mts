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
  description: "Common governed interface for cloud-itonami/app-itonami-market-android under ADR-2608130100 and ADR-0093.",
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

export const objKanseiBlockRecord = defineObject({
  apiName: "KanseiBlockRecord",
  displayName: "Kansei Block Record",
  pluralDisplayName: "Kansei Block Records",
  description: "A raw Awai FS-compatible block fetched from Yataverse and verified in-browser via SHA-256.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cid: str(),
    observedBlockNumber: int(),
    sha256Digest: str(),
    verificationPassed: bool(),
    fetchedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPoolPairDefinition = defineObject({
  apiName: "PoolPairDefinition",
  displayName: "Pool Pair Definition",
  pluralDisplayName: "Pool Pair Definitions",
  description: "A Uniswap v3 pool pair (e.g., WETH/USDC at a given fee tier) tracked by the market application.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    factoryAddress: str(),
    poolAddress: str(),
    tokenPair: str(),
    feeTier: str(),
    tokenAdecimals: int(),
    tokenBdecimals: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaConsentGrant = defineObject({
  apiName: "KotobaConsentGrant",
  displayName: "Kotoba Consent Grant",
  pluralDisplayName: "Kotoba Consent Grants",
  description: "An individual consent record issued by the Kotoba broker authorizing a specific data retrieval operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    consentScope: str(),
    grantedAt: ts(),
    revokedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDisabledFeatureEntry = defineObject({
  apiName: "DisabledFeatureEntry",
  displayName: "Disabled Feature Entry",
  pluralDisplayName: "Disabled Feature Entrys",
  description: "A machine-readable entry in disabled-features.json that blocks CI deployment when the referenced feature is unavailable.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    featureId: str(),
    reason: str(),
    decisionDate: ts(),
    reEnableEligible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeployGateCheck = defineObject({
  apiName: "DeployGateCheck",
  displayName: "Deploy Gate Check",
  pluralDisplayName: "Deploy Gate Checks",
  description: "A single check performed by the deploy-gate script before allowing Pages deployment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkName: str(),
    passed: bool(),
    checkedAt: ts(),
    failureMessage: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProtocolMessage = defineObject({
  apiName: "ProtocolMessage",
  displayName: "Protocol Message",
  pluralDisplayName: "Protocol Messages",
  description: "A message exchanged between the host and guest frames in the Itonami market web UI.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    messageType: str(),
    payloadDigest: str(),
    sentAt: ts(),
    isRestricted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBlockVerifiedByConsent = defineLink({
  apiName: "blockVerifiedByConsent",
  one: {
    object: objKanseiBlockRecord,
    metadata: {
      apiName: "consentGrants",
      displayName: "consentGrants",
      pluralDisplayName: "consentGrants",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaConsentGrant,
    metadata: {
      apiName: "verifiedBlocks",
      displayName: "verifiedBlocks",
      pluralDisplayName: "verifiedBlocks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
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

export const linkDisabledFeatureBlocksDeploy = defineLink({
  apiName: "disabledFeatureBlocksDeploy",
  one: {
    object: objDisabledFeatureEntry,
    metadata: {
      apiName: "gateChecks",
      displayName: "gateChecks",
      pluralDisplayName: "gateChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeployGateCheck,
    metadata: {
      apiName: "blockingFeature",
      displayName: "blockingFeature",
      pluralDisplayName: "blockingFeature",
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
      apiName: "consentGrants",
      displayName: "consentGrants",
      pluralDisplayName: "consentGrants",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaConsentGrant,
    metadata: {
      apiName: "protocolMessages",
      displayName: "protocolMessages",
      pluralDisplayName: "protocolMessages",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeployGateChecksPoolPair = defineLink({
  apiName: "deployGateChecksPoolPair",
  one: {
    object: objDeployGateCheck,
    metadata: {
      apiName: "poolPairs",
      displayName: "poolPairs",
      pluralDisplayName: "poolPairs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPoolPairDefinition,
    metadata: {
      apiName: "gateCheck",
      displayName: "gateCheck",
      pluralDisplayName: "gateCheck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyBlockDigest = defineCreateObjectAction({
  objectType: objKanseiBlockRecord,
  apiName: "verify-block-digest",
  displayName: "Verify Block Digest",
  description: "Recompute the SHA-256 digest of a fetched block and update the verificationPassed flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cid: reqStr(),
    observedBlockNumber: reqInt(),
    sha256Digest: reqStr(),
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
  description: "Mark an active Kotoba consent grant as revoked and record the revocation timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    consentScope: reqStr(),
    grantedAt: reqTs(),
    revokedAt: reqTs(),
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
  description: "Enable or disable a feature entry in disabled-features.json, affecting CI deploy eligibility.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    featureId: reqStr(),
    reason: reqStr(),
    decisionDate: reqTs(),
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
  description: "Execute the deploy-gate script and record pass/fail status for each check.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkName: reqStr(),
    passed: reqBool(),
    checkedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterPoolPair = defineCreateObjectAction({
  objectType: objPoolPairDefinition,
  apiName: "register-pool-pair",
  displayName: "Register Pool Pair",
  description: "Register a new Uniswap v3 pool pair with verified factory address and token decimals.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    factoryAddress: reqStr(),
    poolAddress: reqStr(),
    tokenPair: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
