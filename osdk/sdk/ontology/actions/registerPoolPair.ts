import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerPoolPair {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    factoryAddress: {
      displayName: 'FactoryAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    feeTier: {
      displayName: 'FeeTier';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tokenA: {
      displayName: 'TokenA';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tokenAdecimals: {
      displayName: 'TokenAdecimals';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    tokenB: {
      displayName: 'TokenB';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tokenBdecimals: {
      displayName: 'TokenBdecimals';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a new Uniswap v3 pool pair by verifying the factory address, token order, and decimals against a confirmed block.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly factoryAddress: ActionParam.PrimitiveType<'string'>;

    readonly feeTier?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly tokenA: ActionParam.PrimitiveType<'string'>;

    readonly tokenAdecimals?: ActionParam.PrimitiveType<'integer'> | null;

    readonly tokenB: ActionParam.PrimitiveType<'string'>;

    readonly tokenBdecimals?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new Uniswap v3 pool pair by verifying the factory address, token order, and decimals against a confirmed block.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerPoolPair.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerPoolPair.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new Uniswap v3 pool pair by verifying the factory address, token order, and decimals against a confirmed block.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} factoryAddress
 * @param {ActionParam.PrimitiveType<"integer">} [feeTier]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} tokenA
 * @param {ActionParam.PrimitiveType<"integer">} [tokenAdecimals]
 * @param {ActionParam.PrimitiveType<"string">} tokenB
 * @param {ActionParam.PrimitiveType<"integer">} [tokenBdecimals]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerPoolPair extends ActionDefinition<registerPoolPair.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerPoolPair';
    description: 'Registers a new Uniswap v3 pool pair by verifying the factory address, token order, and decimals against a confirmed block.';
    displayName: 'Register Pool Pair';
    modifiedEntities: {
      PoolPairDefinition: {
        created: true;
        modified: false;
      };
    };
    parameters: registerPoolPair.ParamsDefinition;
    rid: 'ri.action.register-pool-pair';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-pool-pair';

    signatures: registerPoolPair.Signatures;
  };
  apiName: 'registerPoolPair';
  type: 'action';
  unsanitizedApiName: 'register-pool-pair';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerPoolPair: registerPoolPair = {
  apiName: 'registerPoolPair',
  type: 'action',
  unsanitizedApiName: 'register-pool-pair',
  osdkMetadata: $osdkMetadata,
};
