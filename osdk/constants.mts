export const REPO_FULL_NAME = "cloud-itonami/app-itonami-yosoku" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-yosoku-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.yosokuscenariosimulation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiYosoku" as const;
export const ONTOLOGY_DISPLAY_NAME = "Yosoku Scenario Simulation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the yosoku scenario-simulation organ, modeling SD model proposals, simulation runs, scenario patches, and governor-mediated commit decisions within the Tamaki-centered Etzhayyim" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/yosoku-scenario-simulation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ScenarioModel": "entityId",
  "SimulationRun": "entityId",
  "ScenarioPatch": "entityId",
  "GovernorDecision": "entityId",
  "CheckpointRecord": "entityId",
  "AdvisorProposal": "entityId"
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
  "apply-scenario-patch": {
    "objectType": "ScenarioPatch",
    "primaryKey": "entityId"
  },
  "capture-checkpoint": {
    "objectType": "CheckpointRecord",
    "primaryKey": "entityId"
  },
  "escalate-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
