import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace revokeConsentGrant {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consentScope: {
      displayName: 'ConsentScope';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    grantedAt: {
      displayName: 'GrantedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    revokedAt: {
      displayName: 'RevokedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Mark an active Kotoba consent grant as revoked and record the revocation timestamp.
   */
  export interface Params {
    readonly consentScope: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grantedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly revokedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark an active Kotoba consent grant as revoked and record the revocation timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeConsentGrant.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeConsentGrant.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark an active Kotoba consent grant as revoked and record the revocation timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} consentScope
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} grantedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} revokedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface revokeConsentGrant extends ActionDefinition<revokeConsentGrant.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeConsentGrant';
    description: 'Mark an active Kotoba consent grant as revoked and record the revocation timestamp.';
    displayName: 'Revoke Consent Grant';
    modifiedEntities: {
      KotobaConsentGrant: {
        created: true;
        modified: false;
      };
    };
    parameters: revokeConsentGrant.ParamsDefinition;
    rid: 'ri.action.revoke-consent-grant';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-consent-grant';

    signatures: revokeConsentGrant.Signatures;
  };
  apiName: 'revokeConsentGrant';
  type: 'action';
  unsanitizedApiName: 'revoke-consent-grant';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeConsentGrant: revokeConsentGrant = {
  apiName: 'revokeConsentGrant',
  type: 'action',
  unsanitizedApiName: 'revoke-consent-grant',
  osdkMetadata: $osdkMetadata,
};
