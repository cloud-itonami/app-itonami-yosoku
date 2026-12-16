import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitAdvisorProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    isEscalated: {
      displayName: 'IsEscalated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proposalTitle: {
      displayName: 'ProposalTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedDelta: {
      displayName: 'ProposedDelta';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rationaleText: {
      displayName: 'RationaleText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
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
   * Creates a new AdvisorProposal record from the SD-LLM advisor output, linking it to a target ScenarioModel and initiating governor review.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly confidenceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEscalated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly proposalTitle: ActionParam.PrimitiveType<'string'>;

    readonly proposedDelta: ActionParam.PrimitiveType<'string'>;

    readonly rationaleText: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new AdvisorProposal record from the SD-LLM advisor output, linking it to a target ScenarioModel and initiating governor review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitAdvisorProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitAdvisorProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new AdvisorProposal record from the SD-LLM advisor output, linking it to a target ScenarioModel and initiating governor review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"double">} [confidenceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEscalated]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} proposalTitle
 * @param {ActionParam.PrimitiveType<"string">} proposedDelta
 * @param {ActionParam.PrimitiveType<"string">} rationaleText
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitAdvisorProposal extends ActionDefinition<submitAdvisorProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitAdvisorProposal';
    description: 'Creates a new AdvisorProposal record from the SD-LLM advisor output, linking it to a target ScenarioModel and initiating governor review.';
    displayName: 'Submit Advisor Proposal';
    modifiedEntities: {
      AdvisorProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: submitAdvisorProposal.ParamsDefinition;
    rid: 'ri.action.submit-advisor-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-advisor-proposal';

    signatures: submitAdvisorProposal.Signatures;
  };
  apiName: 'submitAdvisorProposal';
  type: 'action';
  unsanitizedApiName: 'submit-advisor-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitAdvisorProposal: submitAdvisorProposal = {
  apiName: 'submitAdvisorProposal',
  type: 'action',
  unsanitizedApiName: 'submit-advisor-proposal',
  osdkMetadata: $osdkMetadata,
};
