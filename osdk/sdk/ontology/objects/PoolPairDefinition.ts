import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KanseiBlockRecord } from './KanseiBlockRecord.js';
import type { DeployGateCheck } from './DeployGateCheck.js';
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

export namespace PoolPairDefinition {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'factoryAddress'
    | 'feeTier'
    | 'governanceStatus'
    | 'poolAddress'
    | 'tokenAdecimals'
    | 'tokenBdecimals'
    | 'tokenPair'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly blockRecords: KanseiBlockRecord.ObjectSet;
    readonly gateCheck: $SingleLinkAccessor<DeployGateCheck>;
  }

  export interface Props {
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
     *   display name: 'FactoryAddress'
     */
    readonly factoryAddress: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FeeTier'
     */
    readonly feeTier: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PoolAddress'
     */
    readonly poolAddress: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TokenAdecimals'
     */
    readonly tokenAdecimals: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TokenBdecimals'
     */
    readonly tokenBdecimals: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TokenPair'
     */
    readonly tokenPair: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PoolPairDefinition, PoolPairDefinition.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PoolPairDefinition.Props = keyof PoolPairDefinition.Props,
  > = $Osdk.Instance<PoolPairDefinition, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PoolPairDefinition.Props = keyof PoolPairDefinition.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PoolPairDefinition extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PoolPairDefinition';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PoolPairDefinition.ObjectSet;
    props: PoolPairDefinition.Props;
    linksType: PoolPairDefinition.Links;
    strictProps: PoolPairDefinition.StrictProps;
    requiredProps: 'entityId';
    apiName: 'PoolPairDefinition';
    description: 'A Uniswap v3 pool pair (e.g., WETH/USDC at a given fee tier) tracked by the market application.';
    displayName: 'Pool Pair Definition';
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
      blockRecords: $ObjectMetadata.Link<KanseiBlockRecord, true>;
      gateCheck: $ObjectMetadata.Link<DeployGateCheck, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'FactoryAddress'
       */
      factoryAddress: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FeeTier'
       */
      feeTier: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PoolAddress'
       */
      poolAddress: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TokenAdecimals'
       */
      tokenAdecimals: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TokenBdecimals'
       */
      tokenBdecimals: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TokenPair'
       */
      tokenPair: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.PoolPairDefinition';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const PoolPairDefinition = {
  type: 'object',
  apiName: 'PoolPairDefinition',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PoolPairDefinition',
  },
} satisfies PoolPairDefinition & { internalDoNotUseMetadata: { rid: string } } as PoolPairDefinition;
