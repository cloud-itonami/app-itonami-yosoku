import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace captureCheckpoint {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capturedAt: {
      displayName: 'CapturedAt';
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
    graphStateSnapshot: {
      displayName: 'GraphStateSnapshot';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isInterruptible: {
      displayName: 'IsInterruptible';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    storageBackend: {
      displayName: 'StorageBackend';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    superstepIndex: {
      displayName: 'SuperstepIndex';
      multiplicity: false;
      nullable: false;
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
   * Persists a StateGraph superstep checkpoint for interrupt-resume and audit trail purposes.
   */
  export interface Params {
    readonly capturedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly graphStateSnapshot: ActionParam.PrimitiveType<'string'>;

    readonly isInterruptible: ActionParam.PrimitiveType<'boolean'>;

    readonly storageBackend?: ActionParam.PrimitiveType<'string'> | null;

    readonly superstepIndex: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Persists a StateGraph superstep checkpoint for interrupt-resume and audit trail purposes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: captureCheckpoint.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<captureCheckpoint.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Persists a StateGraph superstep checkpoint for interrupt-resume and audit trail purposes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [capturedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} graphStateSnapshot
 * @param {ActionParam.PrimitiveType<"boolean">} isInterruptible
 * @param {ActionParam.PrimitiveType<"string">} [storageBackend]
 * @param {ActionParam.PrimitiveType<"integer">} superstepIndex
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface captureCheckpoint extends ActionDefinition<captureCheckpoint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'captureCheckpoint';
    description: 'Persists a StateGraph superstep checkpoint for interrupt-resume and audit trail purposes.';
    displayName: 'Capture Checkpoint';
    modifiedEntities: {
      CheckpointRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: captureCheckpoint.ParamsDefinition;
    rid: 'ri.action.capture-checkpoint';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'capture-checkpoint';

    signatures: captureCheckpoint.Signatures;
  };
  apiName: 'captureCheckpoint';
  type: 'action';
  unsanitizedApiName: 'capture-checkpoint';
  osdkMetadata: typeof $osdkMetadata;
}

export const captureCheckpoint: captureCheckpoint = {
  apiName: 'captureCheckpoint',
  type: 'action',
  unsanitizedApiName: 'capture-checkpoint',
  osdkMetadata: $osdkMetadata,
};
