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
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    poolAddress: {
      displayName: 'PoolAddress';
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
    tokenBdecimals: {
      displayName: 'TokenBdecimals';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    tokenPair: {
      displayName: 'TokenPair';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Register a new Uniswap v3 pool pair with verified factory address and token decimals.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly factoryAddress: ActionParam.PrimitiveType<'string'>;

    readonly feeTier?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly poolAddress: ActionParam.PrimitiveType<'string'>;

    readonly tokenAdecimals?: ActionParam.PrimitiveType<'integer'> | null;

    readonly tokenBdecimals?: ActionParam.PrimitiveType<'integer'> | null;

    readonly tokenPair: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new Uniswap v3 pool pair with verified factory address and token decimals.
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
 * Register a new Uniswap v3 pool pair with verified factory address and token decimals.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} factoryAddress
 * @param {ActionParam.PrimitiveType<"string">} [feeTier]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} poolAddress
 * @param {ActionParam.PrimitiveType<"integer">} [tokenAdecimals]
 * @param {ActionParam.PrimitiveType<"integer">} [tokenBdecimals]
 * @param {ActionParam.PrimitiveType<"string">} tokenPair
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerPoolPair extends ActionDefinition<registerPoolPair.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerPoolPair';
    description: 'Register a new Uniswap v3 pool pair with verified factory address and token decimals.';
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
