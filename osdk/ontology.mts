import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-yosoku under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objScenarioModel = defineObject({
  apiName: "ScenarioModel",
  displayName: "System Dynamics Model",
  pluralDisplayName: "System Dynamics Models",
  description: "An XMILE-structured system dynamics model proposed by the SD-LLM advisor and validated by the ScenarioGovernor before acceptance into the simulation corpus.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelName: str(),
    xmileSource: str(),
    validationStatus: str(),
    structuralIntegrityScore: dbl(),
    isLocked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSimulationRun = defineObject({
  apiName: "SimulationRun",
  displayName: "Simulation Run",
  pluralDisplayName: "Simulation Runs",
  description: "A single execution of a ScenarioModel through the org-oasis-open-xmile engine, producing time-series outputs and plausibility metrics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runLabel: str(),
    horizonSteps: int(),
    plausibilityVerdict: str(),
    peakOutputValue: dbl(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScenarioPatch = defineObject({
  apiName: "ScenarioPatch",
  displayName: "Scenario Patch",
  pluralDisplayName: "Scenario Patchs",
  description: "A bounded parameter perturbation proposed by the advisor (e.g., 'double the growth rate') that modifies a ScenarioModel's policy-fixed or tunable variables.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    patchDescription: str(),
    affectedVariables: str(),
    patchMagnitude: dbl(),
    isPolicyFixed: bool(),
    proposedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An immutable record of the ScenarioGovernor's structural and plausibility verdict on a proposed model or patch, including escalation boundary status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionVerdict: str(),
    structuralFindings: str(),
    plausibilityFindings: str(),
    escalationRequired: bool(),
    decidedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCheckpointRecord = defineObject({
  apiName: "CheckpointRecord",
  displayName: "Checkpoint Record",
  pluralDisplayName: "Checkpoint Records",
  description: "A Datomic or in-memory checkpoint of the langgraph-clj StateGraph superstep loop, enabling interrupt-resume and audit trail for simulation sessions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    superstepIndex: int(),
    graphStateSnapshot: str(),
    isInterruptible: bool(),
    storageBackend: str(),
    capturedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisorProposal = defineObject({
  apiName: "AdvisorProposal",
  displayName: "Advisor Proposal",
  pluralDisplayName: "Advisor Proposals",
  description: "A raw LLM-generated proposal from the SD-LLM advisor layer, pending structural and plausibility validation before becoming a ScenarioModel or ScenarioPatch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalType: str(),
    rawOutput: str(),
    confidenceScore: dbl(),
    isSubmitted: bool(),
    submittedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkModelHasSimulationRuns = defineLink({
  apiName: "modelHasSimulationRuns",
  one: {
    object: objScenarioModel,
    metadata: {
      apiName: "simulationRuns",
      displayName: "simulationRuns",
      pluralDisplayName: "simulationRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSimulationRun,
    metadata: {
      apiName: "parentModel",
      displayName: "parentModel",
      pluralDisplayName: "parentModel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkModelHasScenarioPatches = defineLink({
  apiName: "modelHasScenarioPatches",
  one: {
    object: objScenarioModel,
    metadata: {
      apiName: "scenarioPatches",
      displayName: "scenarioPatches",
      pluralDisplayName: "scenarioPatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScenarioPatch,
    metadata: {
      apiName: "parentModel",
      displayName: "parentModel",
      pluralDisplayName: "parentModel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalYieldsGovernorDecision = defineLink({
  apiName: "proposalYieldsGovernorDecision",
  one: {
    object: objAdvisorProposal,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "sourceProposal",
      displayName: "sourceProposal",
      pluralDisplayName: "sourceProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSimulationRunHasCheckpoint = defineLink({
  apiName: "simulationRunHasCheckpoint",
  one: {
    object: objSimulationRun,
    metadata: {
      apiName: "checkpointRecords",
      displayName: "checkpointRecords",
      pluralDisplayName: "checkpointRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCheckpointRecord,
    metadata: {
      apiName: "parentSimulationRun",
      displayName: "parentSimulationRun",
      pluralDisplayName: "parentSimulationRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScenarioPatchTriggersSimulation = defineLink({
  apiName: "scenarioPatchTriggersSimulation",
  one: {
    object: objScenarioPatch,
    metadata: {
      apiName: "triggeredSimulationRuns",
      displayName: "triggeredSimulationRuns",
      pluralDisplayName: "triggeredSimulationRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSimulationRun,
    metadata: {
      apiName: "sourcePatch",
      displayName: "sourcePatch",
      pluralDisplayName: "sourcePatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitAdvisorProposal = defineCreateObjectAction({
  objectType: objAdvisorProposal,
  apiName: "submit-advisor-proposal",
  displayName: "Submit Advisor Proposal",
  description: "Marks an advisor proposal as submitted to the ScenarioGovernor pipeline for structural and plausibility validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalType: reqStr(),
    rawOutput: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateScenarioModel = defineCreateObjectAction({
  objectType: objScenarioModel,
  apiName: "validate-scenario-model",
  displayName: "Validate Scenario Model",
  description: "Triggers the ScenarioGovernor structural check on a proposed ScenarioModel and updates its validationStatus.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelName: reqStr(),
    xmileSource: reqStr(),
    validationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteSimulationRun = defineCreateObjectAction({
  objectType: objSimulationRun,
  apiName: "execute-simulation-run",
  displayName: "Execute Simulation Run",
  description: "Launches a new simulation run against a validated ScenarioModel using the org-oasis-open-xmile engine.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runLabel: reqStr(),
    horizonSteps: reqInt(),
    plausibilityVerdict: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyScenarioPatch = defineCreateObjectAction({
  objectType: objScenarioPatch,
  apiName: "apply-scenario-patch",
  displayName: "Apply Scenario Patch",
  description: "Applies a governor-approved ScenarioPatch to its parent ScenarioModel and initiates a follow-up simulation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    patchDescription: reqStr(),
    affectedVariables: reqStr(),
    patchMagnitude: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureCheckpoint = defineCreateObjectAction({
  objectType: objCheckpointRecord,
  apiName: "capture-checkpoint",
  displayName: "Capture Checkpoint",
  description: "Persists a StateGraph superstep checkpoint for interrupt-resume and audit trail purposes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    superstepIndex: reqInt(),
    graphStateSnapshot: reqStr(),
    isInterruptible: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "escalate-governor-decision",
  displayName: "Escalate Governor Decision",
  description: "Flags a GovernorDecision for human escalation when the commit authority boundary is exceeded.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionVerdict: reqStr(),
    structuralFindings: reqStr(),
    plausibilityFindings: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
