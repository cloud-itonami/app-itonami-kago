import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerDriverUnit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentLat: {
      displayName: 'CurrentLat';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    currentLng: {
      displayName: 'CurrentLng';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    driverName: {
      displayName: 'DriverName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isOnline: {
      displayName: 'IsOnline';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastSeenAt: {
      displayName: 'LastSeenAt';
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
    vehiclePlate: {
      displayName: 'VehiclePlate';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a new driver unit with vehicle information and sets initial online status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentLat: ActionParam.PrimitiveType<'double'>;

    readonly currentLng?: ActionParam.PrimitiveType<'double'> | null;

    readonly driverName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOnline?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastSeenAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vehiclePlate: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new driver unit with vehicle information and sets initial online status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerDriverUnit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerDriverUnit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new driver unit with vehicle information and sets initial online status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} currentLat
 * @param {ActionParam.PrimitiveType<"double">} [currentLng]
 * @param {ActionParam.PrimitiveType<"string">} driverName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOnline]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSeenAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vehiclePlate
 */
export interface registerDriverUnit extends ActionDefinition<registerDriverUnit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerDriverUnit';
    description: 'Registers a new driver unit with vehicle information and sets initial online status.';
    displayName: 'Register Driver Unit';
    modifiedEntities: {
      DriverUnit: {
        created: true;
        modified: false;
      };
    };
    parameters: registerDriverUnit.ParamsDefinition;
    rid: 'ri.action.register-driver-unit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-driver-unit';

    signatures: registerDriverUnit.Signatures;
  };
  apiName: 'registerDriverUnit';
  type: 'action';
  unsanitizedApiName: 'register-driver-unit';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerDriverUnit: registerDriverUnit = {
  apiName: 'registerDriverUnit',
  type: 'action',
  unsanitizedApiName: 'register-driver-unit',
  osdkMetadata: $osdkMetadata,
};
