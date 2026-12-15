import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace applyScenarioPatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedVariables: {
      displayName: 'AffectedVariables';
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
    isPolicyFixed: {
      displayName: 'IsPolicyFixed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    patchDescription: {
      displayName: 'PatchDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    patchMagnitude: {
      displayName: 'PatchMagnitude';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    proposedAt: {
      displayName: 'ProposedAt';
      multiplicity: false;
      nullable: true;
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
   * Applies a governor-approved ScenarioPatch to its parent ScenarioModel and initiates a follow-up simulation.
   */
  export interface Params {
    readonly affectedVariables: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPolicyFixed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly patchDescription: ActionParam.PrimitiveType<'string'>;

    readonly patchMagnitude: ActionParam.PrimitiveType<'double'>;

    readonly proposedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Applies a governor-approved ScenarioPatch to its parent ScenarioModel and initiates a follow-up simulation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: applyScenarioPatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<applyScenarioPatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Applies a governor-approved ScenarioPatch to its parent ScenarioModel and initiates a follow-up simulation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} affectedVariables
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPolicyFixed]
 * @param {ActionParam.PrimitiveType<"string">} patchDescription
 * @param {ActionParam.PrimitiveType<"double">} patchMagnitude
 * @param {ActionParam.PrimitiveType<"timestamp">} [proposedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface applyScenarioPatch extends ActionDefinition<applyScenarioPatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'applyScenarioPatch';
    description: 'Applies a governor-approved ScenarioPatch to its parent ScenarioModel and initiates a follow-up simulation.';
    displayName: 'Apply Scenario Patch';
    modifiedEntities: {
      ScenarioPatch: {
        created: true;
        modified: false;
      };
    };
    parameters: applyScenarioPatch.ParamsDefinition;
    rid: 'ri.action.apply-scenario-patch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'apply-scenario-patch';

    signatures: applyScenarioPatch.Signatures;
  };
  apiName: 'applyScenarioPatch';
  type: 'action';
  unsanitizedApiName: 'apply-scenario-patch';
  osdkMetadata: typeof $osdkMetadata;
}

export const applyScenarioPatch: applyScenarioPatch = {
  apiName: 'applyScenarioPatch',
  type: 'action',
  unsanitizedApiName: 'apply-scenario-patch',
  osdkMetadata: $osdkMetadata,
};
