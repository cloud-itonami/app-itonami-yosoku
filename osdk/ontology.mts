import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAdvisorProposal = defineObject({
  apiName: "AdvisorProposal",
  displayName: "Advisor Proposal",
  pluralDisplayName: "Advisor Proposals",
  description: "A bounded scenario proposal generated by the SD-LLM advisor organ, containing draft System-Dynamics modifications and rationale.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalTitle: str(),
    rationaleText: str(),
    proposedDelta: str(),
    confidenceScore: dbl(),
    submittedAt: ts(),
    isEscalated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScenarioModel = defineObject({
  apiName: "ScenarioModel",
  displayName: "Scenario Model",
  pluralDisplayName: "Scenario Models",
  description: "A versioned System-Dynamics model (XMILE-compatible) representing a bounded simulation state, governed by structural and plausibility checks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelVersion: int(),
    xmileDigest: str(),
    variableCount: int(),
    policyFixedCount: int(),
    lastModifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSimulationRun = defineObject({
  apiName: "SimulationRun",
  displayName: "Simulation Run",
  pluralDisplayName: "Simulation Runs",
  description: "A single execution of a scenario model through the langgraph-clj StateGraph runtime, producing time-series output and plausibility metrics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runStatus: str(),
    stepCount: int(),
    elapsedSeconds: dbl(),
    plausibilityScore: dbl(),
    startedAt: ts(),
    completedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCheckpointRecord = defineObject({
  apiName: "CheckpointRecord",
  displayName: "Checkpoint Record",
  pluralDisplayName: "Checkpoint Records",
  description: "A durable snapshot of the langgraph-clj StateGraph state, enabling interrupt-resume and rollback across Datomic or in-memory stores.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkpointLabel: str(),
    stateDigest: str(),
    storeBackend: str(),
    capturedAt: ts(),
    isRestorable: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An authoritative decision record from the ScenarioGovernor, retaining commit authority over scenario model changes and simulation execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    structuralCheckPassed: bool(),
    plausibilityCheckPassed: bool(),
    decisionRationale: str(),
    decidedAt: ts(),
    requiresHumanReview: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScenarioPatch = defineObject({
  apiName: "ScenarioPatch",
  displayName: "Scenario Patch",
  pluralDisplayName: "Scenario Patchs",
  description: "A targeted modification to a ScenarioModel, applied as a bounded delta before simulation execution, validated against policy-fixed variable constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    patchDigest: str(),
    patchType: str(),
    affectedVariables: str(),
    appliedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProposalForModel = defineLink({
  apiName: "proposalForModel",
  one: {
    object: objAdvisorProposal,
    metadata: {
      apiName: "targetModels",
      displayName: "targetModels",
      pluralDisplayName: "targetModels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScenarioModel,
    metadata: {
      apiName: "sourceProposals",
      displayName: "sourceProposals",
      pluralDisplayName: "sourceProposals",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRunOfModel = defineLink({
  apiName: "runOfModel",
  one: {
    object: objSimulationRun,
    metadata: {
      apiName: "targetModels",
      displayName: "targetModels",
      pluralDisplayName: "targetModels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScenarioModel,
    metadata: {
      apiName: "sourceRuns",
      displayName: "sourceRuns",
      pluralDisplayName: "sourceRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCheckpointOfRun = defineLink({
  apiName: "checkpointOfRun",
  one: {
    object: objCheckpointRecord,
    metadata: {
      apiName: "targetRuns",
      displayName: "targetRuns",
      pluralDisplayName: "targetRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSimulationRun,
    metadata: {
      apiName: "sourceCheckpoints",
      displayName: "sourceCheckpoints",
      pluralDisplayName: "sourceCheckpoints",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDecisionForProposal = defineLink({
  apiName: "decisionForProposal",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "targetProposals",
      displayName: "targetProposals",
      pluralDisplayName: "targetProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdvisorProposal,
    metadata: {
      apiName: "sourceDecisions",
      displayName: "sourceDecisions",
      pluralDisplayName: "sourceDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPatchAppliedToModel = defineLink({
  apiName: "patchAppliedToModel",
  one: {
    object: objScenarioPatch,
    metadata: {
      apiName: "targetModels",
      displayName: "targetModels",
      pluralDisplayName: "targetModels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScenarioModel,
    metadata: {
      apiName: "sourcePatches",
      displayName: "sourcePatches",
      pluralDisplayName: "sourcePatches",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "yosokuScenarioSimulationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "yosokuScenarioSimulationGovernedRecords",
      displayName: "yosokuScenarioSimulationGovernedRecords",
      pluralDisplayName: "yosokuScenarioSimulationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdvisorProposal,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "yosokuScenarioSimulationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "yosokuScenarioSimulationDomainItems",
      displayName: "yosokuScenarioSimulationDomainItems",
      pluralDisplayName: "yosokuScenarioSimulationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdvisorProposal,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionSubmitAdvisorProposal = defineCreateObjectAction({
  objectType: objAdvisorProposal,
  apiName: "submit-advisor-proposal",
  displayName: "Submit Advisor Proposal",
  description: "Creates a new AdvisorProposal record from the SD-LLM advisor output, linking it to a target ScenarioModel and initiating governor review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalTitle: reqStr(),
    rationaleText: reqStr(),
    proposedDelta: reqStr(),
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
  description: "Runs structural and plausibility checks against a ScenarioModel, producing a GovernorDecision record with VALIDATE_ONLY or VALIDATE_AND_EXECUTE outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelVersion: reqInt(),
    xmileDigest: reqStr(),
    variableCount: reqInt(),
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
  description: "Launches a new SimulationRun against a validated ScenarioModel, applying any approved ScenarioPatches and tracking superstep progress.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runStatus: reqStr(),
    stepCount: reqInt(),
    elapsedSeconds: reqDbl(),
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
  description: "Snapshots the current langgraph-clj StateGraph state into a CheckpointRecord for interrupt-resume or rollback capability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkpointLabel: reqStr(),
    stateDigest: reqStr(),
    storeBackend: reqStr(),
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
  description: "Marks a GovernorDecision as requiring human escalation boundary review, updating the requiresHumanReview flag and routing to the human operator.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    structuralCheckPassed: reqBool(),
    plausibilityCheckPassed: reqBool(),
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
  description: "Applies a validated ScenarioPatch to its target ScenarioModel, incrementing the model version and recording the patch digest binding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    patchDigest: reqStr(),
    patchType: reqStr(),
    affectedVariables: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
