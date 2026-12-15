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
    artifactType: {
      displayName: 'ArtifactType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    byteSize: {
      displayName: 'ByteSize';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    filePath: {
      displayName: 'FilePath';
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
      nullable: true;
      type: 'boolean';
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
   * Records the migration of an appview artifact from the etzhayyim/root monorepo, capturing source revision and byte size.
   */
  export interface Params {
    readonly artifactType: ActionParam.PrimitiveType<'string'>;

    readonly byteSize: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filePath: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMigrated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sourceRevision?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the migration of an appview artifact from the etzhayyim/root monorepo, capturing source revision and byte size.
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
 * Records the migration of an appview artifact from the etzhayyim/root monorepo, capturing source revision and byte size.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactType
 * @param {ActionParam.PrimitiveType<"integer">} byteSize
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} filePath
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isMigrated]
 * @param {ActionParam.PrimitiveType<"string">} [sourceRevision]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface migrateAppviewArtifact extends ActionDefinition<migrateAppviewArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'migrateAppviewArtifact';
    description: 'Records the migration of an appview artifact from the etzhayyim/root monorepo, capturing source revision and byte size.';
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
