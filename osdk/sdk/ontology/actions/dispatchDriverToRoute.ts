import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchDriverToRoute {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedDriverId: {
      displayName: 'AssignedDriverId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchedAt: {
      displayName: 'DispatchedAt';
      multiplicity: false;
      nullable: true;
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
    estimatedDistanceKm: {
      displayName: 'EstimatedDistanceKm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    estimatedDurationMin: {
      displayName: 'EstimatedDurationMin';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Assigns an available driver unit to an active dispatch route and sets the route to active status.
   */
  export interface Params {
    readonly assignedDriverId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedDistanceKm: ActionParam.PrimitiveType<'double'>;

    readonly estimatedDurationMin: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns an available driver unit to an active dispatch route and sets the route to active status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchDriverToRoute.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchDriverToRoute.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns an available driver unit to an active dispatch route and sets the route to active status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assignedDriverId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [dispatchedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} estimatedDistanceKm
 * @param {ActionParam.PrimitiveType<"integer">} estimatedDurationMin
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchDriverToRoute extends ActionDefinition<dispatchDriverToRoute.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchDriverToRoute';
    description: 'Assigns an available driver unit to an active dispatch route and sets the route to active status.';
    displayName: 'Dispatch Driver to Route';
    modifiedEntities: {
      DispatchRoute: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchDriverToRoute.ParamsDefinition;
    rid: 'ri.action.dispatch-driver-to-route';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-driver-to-route';

    signatures: dispatchDriverToRoute.Signatures;
  };
  apiName: 'dispatchDriverToRoute';
  type: 'action';
  unsanitizedApiName: 'dispatch-driver-to-route';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchDriverToRoute: dispatchDriverToRoute = {
  apiName: 'dispatchDriverToRoute',
  type: 'action',
  unsanitizedApiName: 'dispatch-driver-to-route',
  osdkMetadata: $osdkMetadata,
};
