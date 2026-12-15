import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KotobaConsentGrant } from './KotobaConsentGrant.js';
import type { PoolPairDefinition } from './PoolPairDefinition.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace KanseiBlockRecord {
  export type PropertyKeys =
    | 'cid'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'fetchedAt'
    | 'governanceStatus'
    | 'observedBlockNumber'
    | 'sha256Digest'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationPassed';

  export interface Links {
    readonly consentGrants: KotobaConsentGrant.ObjectSet;
    readonly poolPair: $SingleLinkAccessor<PoolPairDefinition>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Cid'
     */
    readonly cid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FetchedAt'
     */
    readonly fetchedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObservedBlockNumber'
     */
    readonly observedBlockNumber: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Sha256Digest'
     */
    readonly sha256Digest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerificationPassed'
     */
    readonly verificationPassed: $PropType['boolean'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<KanseiBlockRecord, KanseiBlockRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KanseiBlockRecord.Props = keyof KanseiBlockRecord.Props,
  > = $Osdk.Instance<KanseiBlockRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KanseiBlockRecord.Props = keyof KanseiBlockRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KanseiBlockRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KanseiBlockRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KanseiBlockRecord.ObjectSet;
    props: KanseiBlockRecord.Props;
    linksType: KanseiBlockRecord.Links;
    strictProps: KanseiBlockRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'KanseiBlockRecord';
    description: 'A raw Awai FS-compatible block fetched from Yataverse and verified in-browser via SHA-256.';
    displayName: 'Kansei Block Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      consentGrants: $ObjectMetadata.Link<KotobaConsentGrant, true>;
      poolPair: $ObjectMetadata.Link<PoolPairDefinition, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Cid'
       */
      cid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FetchedAt'
       */
      fetchedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservedBlockNumber'
       */
      observedBlockNumber: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Sha256Digest'
       */
      sha256Digest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerificationPassed'
       */
      verificationPassed: $PropertyDef<'boolean', 'nullable', 'single'>;
    };
    rid: 'ri.KanseiBlockRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const KanseiBlockRecord = {
  type: 'object',
  apiName: 'KanseiBlockRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KanseiBlockRecord',
  },
} satisfies KanseiBlockRecord & { internalDoNotUseMetadata: { rid: string } } as KanseiBlockRecord;
