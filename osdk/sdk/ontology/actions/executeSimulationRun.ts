import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeSimulationRun {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    horizonSteps: {
      displayName: 'HorizonSteps';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    peakOutputValue: {
      displayName: 'PeakOutputValue';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    plausibilityVerdict: {
      displayName: 'PlausibilityVerdict';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runLabel: {
      displayName: 'RunLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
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
   * Launches a new simulation run against a validated ScenarioModel using the org-oasis-open-xmile engine.
   */
  export interface Params {
    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly horizonSteps: ActionParam.PrimitiveType<'integer'>;

    readonly peakOutputValue?: ActionParam.PrimitiveType<'double'> | null;

    readonly plausibilityVerdict: ActionParam.PrimitiveType<'string'>;

    readonly runLabel: ActionParam.PrimitiveType<'string'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Launches a new simulation run against a validated ScenarioModel using the org-oasis-open-xmile engine.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeSimulationRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeSimulationRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Launches a new simulation run against a validated ScenarioModel using the org-oasis-open-xmile engine.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} horizonSteps
 * @param {ActionParam.PrimitiveType<"double">} [peakOutputValue]
 * @param {ActionParam.PrimitiveType<"string">} plausibilityVerdict
 * @param {ActionParam.PrimitiveType<"string">} runLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeSimulationRun extends ActionDefinition<executeSimulationRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeSimulationRun';
    description: 'Launches a new simulation run against a validated ScenarioModel using the org-oasis-open-xmile engine.';
    displayName: 'Execute Simulation Run';
    modifiedEntities: {
      SimulationRun: {
        created: true;
        modified: false;
      };
    };
    parameters: executeSimulationRun.ParamsDefinition;
    rid: 'ri.action.execute-simulation-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-simulation-run';

    signatures: executeSimulationRun.Signatures;
  };
  apiName: 'executeSimulationRun';
  type: 'action';
  unsanitizedApiName: 'execute-simulation-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeSimulationRun: executeSimulationRun = {
  apiName: 'executeSimulationRun',
  type: 'action',
  unsanitizedApiName: 'execute-simulation-run',
  osdkMetadata: $osdkMetadata,
};
