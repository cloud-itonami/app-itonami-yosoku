import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SimulationRun } from './SimulationRun.js';
import type { ScenarioPatch } from './ScenarioPatch.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ScenarioModel {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isLocked'
    | 'modelName'
    | 'structuralIntegrityScore'
    | 'updatedAt'
    | 'validationDigest'
    | 'validationStatus'
    | 'xmileSource';

  export interface Links {
    readonly scenarioPatches: ScenarioPatch.ObjectSet;
    readonly simulationRuns: SimulationRun.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsLocked'
     */
    readonly isLocked: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ModelName'
     */
    readonly modelName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StructuralIntegrityScore'
     */
    readonly structuralIntegrityScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationStatus'
     */
    readonly validationStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'XmileSource'
     */
    readonly xmileSource: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ScenarioModel, ScenarioModel.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ScenarioModel.Props = keyof ScenarioModel.Props,
  > = $Osdk.Instance<ScenarioModel, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ScenarioModel.Props = keyof ScenarioModel.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ScenarioModel extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ScenarioModel';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ScenarioModel.ObjectSet;
    props: ScenarioModel.Props;
    linksType: ScenarioModel.Links;
    strictProps: ScenarioModel.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ScenarioModel';
    description: 'An XMILE-structured system dynamics model proposed by the SD-LLM advisor and validated by the ScenarioGovernor before acceptance into the simulation corpus.';
    displayName: 'System Dynamics Model';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      scenarioPatches: $ObjectMetadata.Link<ScenarioPatch, true>;
      simulationRuns: $ObjectMetadata.Link<SimulationRun, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsLocked'
       */
      isLocked: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ModelName'
       */
      modelName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StructuralIntegrityScore'
       */
      structuralIntegrityScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationStatus'
       */
      validationStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'XmileSource'
       */
      xmileSource: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ScenarioModel';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ScenarioModel = {
  type: 'object',
  apiName: 'ScenarioModel',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ScenarioModel',
  },
} satisfies ScenarioModel & { internalDoNotUseMetadata: { rid: string } } as ScenarioModel;
