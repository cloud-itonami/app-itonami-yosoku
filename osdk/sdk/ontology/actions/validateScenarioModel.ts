import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateScenarioModel {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isLocked: {
      displayName: 'IsLocked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    modelName: {
      displayName: 'ModelName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    structuralIntegrityScore: {
      displayName: 'StructuralIntegrityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    validationStatus: {
      displayName: 'ValidationStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    xmileSource: {
      displayName: 'XmileSource';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Triggers the ScenarioGovernor structural check on a proposed ScenarioModel and updates its validationStatus.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLocked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly modelName: ActionParam.PrimitiveType<'string'>;

    readonly structuralIntegrityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validationStatus: ActionParam.PrimitiveType<'string'>;

    readonly xmileSource: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers the ScenarioGovernor structural check on a proposed ScenarioModel and updates its validationStatus.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateScenarioModel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateScenarioModel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers the ScenarioGovernor structural check on a proposed ScenarioModel and updates its validationStatus.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isLocked]
 * @param {ActionParam.PrimitiveType<"string">} modelName
 * @param {ActionParam.PrimitiveType<"double">} [structuralIntegrityScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} validationStatus
 * @param {ActionParam.PrimitiveType<"string">} xmileSource
 */
export interface validateScenarioModel extends ActionDefinition<validateScenarioModel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateScenarioModel';
    description: 'Triggers the ScenarioGovernor structural check on a proposed ScenarioModel and updates its validationStatus.';
    displayName: 'Validate Scenario Model';
    modifiedEntities: {
      ScenarioModel: {
        created: true;
        modified: false;
      };
    };
    parameters: validateScenarioModel.ParamsDefinition;
    rid: 'ri.action.validate-scenario-model';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-scenario-model';

    signatures: validateScenarioModel.Signatures;
  };
  apiName: 'validateScenarioModel';
  type: 'action';
  unsanitizedApiName: 'validate-scenario-model';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateScenarioModel: validateScenarioModel = {
  apiName: 'validateScenarioModel',
  type: 'action',
  unsanitizedApiName: 'validate-scenario-model',
  osdkMetadata: $osdkMetadata,
};
