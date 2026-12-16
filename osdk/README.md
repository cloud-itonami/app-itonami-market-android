<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-market-android — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-market-android-v1`
- **Display Name**: Itonami Market Kansei Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiMarketKanseiToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiMarketKanseiToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PoolPairDefinition` (PK: `entityId`) — A Uniswap v3 pool pair (e.g. WETH/USDC) tracked by the market app, identified by factory address, token order, and fee tier.
- `KanseiBlockRecord` (PK: `entityId`) — An observed Ethereum block containing Awai FS-compatible raw block data, verified via SHA-256 digest against the published CID.
- `KotobaConsentGrant` (PK: `entityId`) — A per-user consent grant issued by the Kotoba broker, authorizing specific data egress operations such as Yataverse reads.
- `DisabledFeatureEntry` (PK: `entityId`) — A machine-readable entry in disabled-features.json that blocks CI deployment until the feature is re-enabled.
- `DeployGateCheck` (PK: `entityId`) — A single check executed by scripts/deploy-gate.mjs to determine whether CI may proceed with Pages deployment.
- `ProtocolMessage` (PK: `entityId`) — An inter-component message exchanged between the host and guest frames in the Tauri webview, used for market data and consent coordination.
