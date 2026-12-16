import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createRideRequest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    dropoffLat: {
      displayName: 'DropoffLat';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    dropoffLon: {
      displayName: 'DropoffLon';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    passengerId: {
      displayName: 'PassengerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pickupLat: {
      displayName: 'PickupLat';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    pickupLon: {
      displayName: 'PickupLon';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    status: {
      displayName: 'Status';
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
   * Creates a new ride request with pickup and dropoff coordinates, setting initial status to pending.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dropoffLat?: ActionParam.PrimitiveType<'double'> | null;

    readonly dropoffLon?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly passengerId: ActionParam.PrimitiveType<'string'>;

    readonly pickupLat: ActionParam.PrimitiveType<'double'>;

    readonly pickupLon: ActionParam.PrimitiveType<'double'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new ride request with pickup and dropoff coordinates, setting initial status to pending.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createRideRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createRideRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new ride request with pickup and dropoff coordinates, setting initial status to pending.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [dropoffLat]
 * @param {ActionParam.PrimitiveType<"double">} [dropoffLon]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} passengerId
 * @param {ActionParam.PrimitiveType<"double">} pickupLat
 * @param {ActionParam.PrimitiveType<"double">} pickupLon
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createRideRequest extends ActionDefinition<createRideRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createRideRequest';
    description: 'Creates a new ride request with pickup and dropoff coordinates, setting initial status to pending.';
    displayName: 'Create Ride Request';
    modifiedEntities: {
      RideRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: createRideRequest.ParamsDefinition;
    rid: 'ri.action.create-ride-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-ride-request';

    signatures: createRideRequest.Signatures;
  };
  apiName: 'createRideRequest';
  type: 'action';
  unsanitizedApiName: 'create-ride-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const createRideRequest: createRideRequest = {
  apiName: 'createRideRequest',
  type: 'action',
  unsanitizedApiName: 'create-ride-request',
  osdkMetadata: $osdkMetadata,
};
