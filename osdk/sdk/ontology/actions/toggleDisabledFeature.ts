import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace toggleDisabledFeature {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionDate: {
      displayName: 'DecisionDate';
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
    featureId: {
      displayName: 'FeatureId';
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
    reason: {
      displayName: 'Reason';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reEnableEligible: {
      displayName: 'ReEnableEligible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Enable or disable a feature entry in disabled-features.json, affecting CI deploy eligibility.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly featureId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reason: ActionParam.PrimitiveType<'string'>;

    readonly reEnableEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enable or disable a feature entry in disabled-features.json, affecting CI deploy eligibility.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: toggleDisabledFeature.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<toggleDisabledFeature.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enable or disable a feature entry in disabled-features.json, affecting CI deploy eligibility.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} decisionDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} featureId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} reason
 * @param {ActionParam.PrimitiveType<"boolean">} [reEnableEligible]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface toggleDisabledFeature extends ActionDefinition<toggleDisabledFeature.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'toggleDisabledFeature';
    description: 'Enable or disable a feature entry in disabled-features.json, affecting CI deploy eligibility.';
    displayName: 'Toggle Disabled Feature';
    modifiedEntities: {
      DisabledFeatureEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: toggleDisabledFeature.ParamsDefinition;
    rid: 'ri.action.toggle-disabled-feature';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'toggle-disabled-feature';

    signatures: toggleDisabledFeature.Signatures;
  };
  apiName: 'toggleDisabledFeature';
  type: 'action';
  unsanitizedApiName: 'toggle-disabled-feature';
  osdkMetadata: typeof $osdkMetadata;
}

export const toggleDisabledFeature: toggleDisabledFeature = {
  apiName: 'toggleDisabledFeature',
  type: 'action',
  unsanitizedApiName: 'toggle-disabled-feature',
  osdkMetadata: $osdkMetadata,
};
