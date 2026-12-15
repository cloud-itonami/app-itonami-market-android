import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyBlockDigest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cid: {
      displayName: 'Cid';
      multiplicity: false;
      nullable: false;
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
    fetchedAt: {
      displayName: 'FetchedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    observedBlockNumber: {
      displayName: 'ObservedBlockNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sha256Digest: {
      displayName: 'Sha256Digest';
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
    verificationPassed: {
      displayName: 'VerificationPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Recompute the SHA-256 digest of a fetched block and update the verificationPassed flag.
   */
  export interface Params {
    readonly cid: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fetchedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly observedBlockNumber: ActionParam.PrimitiveType<'integer'>;

    readonly sha256Digest: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationPassed?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recompute the SHA-256 digest of a fetched block and update the verificationPassed flag.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyBlockDigest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyBlockDigest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recompute the SHA-256 digest of a fetched block and update the verificationPassed flag.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cid
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [fetchedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} observedBlockNumber
 * @param {ActionParam.PrimitiveType<"string">} sha256Digest
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [verificationPassed]
 */
export interface verifyBlockDigest extends ActionDefinition<verifyBlockDigest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyBlockDigest';
    description: 'Recompute the SHA-256 digest of a fetched block and update the verificationPassed flag.';
    displayName: 'Verify Block Digest';
    modifiedEntities: {
      KanseiBlockRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyBlockDigest.ParamsDefinition;
    rid: 'ri.action.verify-block-digest';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-block-digest';

    signatures: verifyBlockDigest.Signatures;
  };
  apiName: 'verifyBlockDigest';
  type: 'action';
  unsanitizedApiName: 'verify-block-digest';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyBlockDigest: verifyBlockDigest = {
  apiName: 'verifyBlockDigest',
  type: 'action',
  unsanitizedApiName: 'verify-block-digest',
  osdkMetadata: $osdkMetadata,
};
