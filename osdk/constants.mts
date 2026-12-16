export const REPO_FULL_NAME = "cloud-itonami/app-itonami-yosoku" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-yosoku-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.yosokuscenariosimulation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiYosoku" as const;
export const ONTOLOGY_DISPLAY_NAME = "Yosoku Scenario Simulation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for bounded System-Dynamics scenario simulation, covering advisor proposals, scenario models, simulation runs, checkpoints, and governor decisions within the Tamaki-centered Etzhayyi" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "yosokuScenarioSimulationToRepositoryAnchor",
    "fromObject": "AdvisorProposal",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "yosokuScenarioSimulationToCanonicalParent",
    "fromObject": "AdvisorProposal",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/yosoku-scenario-simulation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AdvisorProposal": "entityId",
  "ScenarioModel": "entityId",
  "SimulationRun": "entityId",
  "CheckpointRecord": "entityId",
  "GovernorDecision": "entityId",
  "ScenarioPatch": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-advisor-proposal": {
    "objectType": "AdvisorProposal",
    "primaryKey": "entityId"
  },
  "validate-scenario-model": {
    "objectType": "ScenarioModel",
    "primaryKey": "entityId"
  },
  "execute-simulation-run": {
    "objectType": "SimulationRun",
    "primaryKey": "entityId"
  },
  "capture-checkpoint": {
    "objectType": "CheckpointRecord",
    "primaryKey": "entityId"
  },
  "escalate-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "apply-scenario-patch": {
    "objectType": "ScenarioPatch",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
