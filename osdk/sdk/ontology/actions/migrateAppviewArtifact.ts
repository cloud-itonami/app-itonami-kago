import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace migrateAppviewArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactDigest: {
      displayName: 'ArtifactDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    buildPipeline: {
      displayName: 'BuildPipeline';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    builtAt: {
      displayName: 'BuiltAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    isMigrated: {
      displayName: 'IsMigrated';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceRevision: {
      displayName: 'SourceRevision';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Marks an appview artifact as migrated from the source repository revision, recording the migration digest.
   */
  export interface Params {
    readonly artifactDigest: ActionParam.PrimitiveType<'string'>;

    readonly buildPipeline: ActionParam.PrimitiveType<'string'>;

    readonly builtAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMigrated: ActionParam.PrimitiveType<'boolean'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceRevision?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an appview artifact as migrated from the source repository revision, recording the migration digest.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: migrateAppviewArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<migrateAppviewArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an appview artifact as migrated from the source repository revision, recording the migration digest.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactDigest
 * @param {ActionParam.PrimitiveType<"string">} buildPipeline
 * @param {ActionParam.PrimitiveType<"timestamp">} [builtAt]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isMigrated
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [sourceRevision]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface migrateAppviewArtifact extends ActionDefinition<migrateAppviewArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'migrateAppviewArtifact';
    description: 'Marks an appview artifact as migrated from the source repository revision, recording the migration digest.';
    displayName: 'Migrate Appview Artifact';
    modifiedEntities: {
      AppviewArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: migrateAppviewArtifact.ParamsDefinition;
    rid: 'ri.action.migrate-appview-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'migrate-appview-artifact';

    signatures: migrateAppviewArtifact.Signatures;
  };
  apiName: 'migrateAppviewArtifact';
  type: 'action';
  unsanitizedApiName: 'migrate-appview-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const migrateAppviewArtifact: migrateAppviewArtifact = {
  apiName: 'migrateAppviewArtifact',
  type: 'action',
  unsanitizedApiName: 'migrate-appview-artifact',
  osdkMetadata: $osdkMetadata,
};
