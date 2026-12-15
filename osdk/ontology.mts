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
  description: "Common governed interface for cloud-itonami/app-itonami-kago under ADR-2608130100 and ADR-0093.",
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

export const objRideRequest = defineObject({
  apiName: "RideRequest",
  displayName: "Ride Request",
  pluralDisplayName: "Ride Requests",
  description: "A passenger-initiated request for a ride, tracked through its lifecycle from creation to completion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    passengerId: str(),
    originLat: dbl(),
    originLng: dbl(),
    destinationLat: dbl(),
    destinationLng: dbl(),
    requestedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDriverUnit = defineObject({
  apiName: "DriverUnit",
  displayName: "Driver Unit",
  pluralDisplayName: "Driver Units",
  description: "A registered driver entity available for ride dispatch, with operational state and vehicle assignment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    driverName: str(),
    vehiclePlate: str(),
    currentLat: dbl(),
    currentLng: dbl(),
    isOnline: bool(),
    lastSeenAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDispatchRoute = defineObject({
  apiName: "DispatchRoute",
  displayName: "Dispatch Route",
  pluralDisplayName: "Dispatch Routes",
  description: "A computed route assignment linking a ride request to a driver unit, including estimated travel metrics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assignedDriverId: str(),
    estimatedDurationMin: int(),
    estimatedDistanceKm: dbl(),
    dispatchedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceManifest = defineObject({
  apiName: "ServiceManifest",
  displayName: "Service Manifest",
  pluralDisplayName: "Service Manifests",
  description: "A kotodama.jsonld service manifest defining routes, triggers, KV stores, and governance policies for the kago appview.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestId: str(),
    hostDomain: str(),
    routeCount: int(),
    triggerCount: int(),
    governanceEnabled: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppviewArtifact = defineObject({
  apiName: "AppviewArtifact",
  displayName: "Appview Artifact",
  pluralDisplayName: "Appview Artifacts",
  description: "A build artifact or source file within the ClojureScript appview, tracked for provenance and migration status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filePath: str(),
    artifactType: str(),
    byteSize: int(),
    isMigrated: bool(),
    sourceRevision: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorRunbook = defineObject({
  apiName: "OperatorRunbook",
  displayName: "Operator Runbook",
  pluralDisplayName: "Operator Runbooks",
  description: "An operational procedure document (e.g., operator-quickstart.md) governing how operators interact with the kago platform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runbookTitle: str(),
    docPath: str(),
    sectionCount: int(),
    isVerified: bool(),
    lastUpdatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRideRequestAssignedRoute = defineLink({
  apiName: "rideRequestAssignedRoute",
  one: {
    object: objRideRequest,
    metadata: {
      apiName: "assignedRoutes",
      displayName: "assignedRoutes",
      pluralDisplayName: "assignedRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDispatchRoute,
    metadata: {
      apiName: "requestingRide",
      displayName: "requestingRide",
      pluralDisplayName: "requestingRide",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDispatchRouteAssignedDriver = defineLink({
  apiName: "dispatchRouteAssignedDriver",
  one: {
    object: objDispatchRoute,
    metadata: {
      apiName: "assignedDrivers",
      displayName: "assignedDrivers",
      pluralDisplayName: "assignedDrivers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDriverUnit,
    metadata: {
      apiName: "dispatchRoutes",
      displayName: "dispatchRoutes",
      pluralDisplayName: "dispatchRoutes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkServiceManifestContainsArtifact = defineLink({
  apiName: "serviceManifestContainsArtifact",
  one: {
    object: objServiceManifest,
    metadata: {
      apiName: "containedArtifacts",
      displayName: "containedArtifacts",
      pluralDisplayName: "containedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppviewArtifact,
    metadata: {
      apiName: "containingManifest",
      displayName: "containingManifest",
      pluralDisplayName: "containingManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorRunbookGovernsManifest = defineLink({
  apiName: "operatorRunbookGovernsManifest",
  one: {
    object: objOperatorRunbook,
    metadata: {
      apiName: "governedManifests",
      displayName: "governedManifests",
      pluralDisplayName: "governedManifests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceManifest,
    metadata: {
      apiName: "governingRunbook",
      displayName: "governingRunbook",
      pluralDisplayName: "governingRunbook",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAppviewArtifactBelongsToManifest = defineLink({
  apiName: "appviewArtifactBelongsToManifest",
  one: {
    object: objAppviewArtifact,
    metadata: {
      apiName: "manifestMemberships",
      displayName: "manifestMemberships",
      pluralDisplayName: "manifestMemberships",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceManifest,
    metadata: {
      apiName: "memberArtifacts",
      displayName: "memberArtifacts",
      pluralDisplayName: "memberArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateRideRequest = defineCreateObjectAction({
  objectType: objRideRequest,
  apiName: "create-ride-request",
  displayName: "Create Ride Request",
  description: "Creates a new ride request record with origin/destination coordinates and initial status of 'requested'.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    passengerId: reqStr(),
    originLat: reqDbl(),
    originLng: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchDriverToRoute = defineCreateObjectAction({
  objectType: objDispatchRoute,
  apiName: "dispatch-driver-to-route",
  displayName: "Dispatch Driver to Route",
  description: "Assigns an available driver unit to an active dispatch route and sets the route to active status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assignedDriverId: reqStr(),
    estimatedDurationMin: reqInt(),
    estimatedDistanceKm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCancelRideRequest = defineCreateObjectAction({
  objectType: objRideRequest,
  apiName: "cancel-ride-request",
  displayName: "Cancel Ride Request",
  description: "Marks a ride request as cancelled and deactivates any associated dispatch routes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    passengerId: reqStr(),
    originLat: reqDbl(),
    originLng: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterDriverUnit = defineCreateObjectAction({
  objectType: objDriverUnit,
  apiName: "register-driver-unit",
  displayName: "Register Driver Unit",
  description: "Registers a new driver unit with vehicle information and sets initial online status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    driverName: reqStr(),
    vehiclePlate: reqStr(),
    currentLat: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyOperatorRunbook = defineCreateObjectAction({
  objectType: objOperatorRunbook,
  apiName: "verify-operator-runbook",
  displayName: "Verify Operator Runbook",
  description: "Marks an operator runbook as verified after confirming its procedures against live system measurements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runbookTitle: reqStr(),
    docPath: reqStr(),
    sectionCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMigrateAppviewArtifact = defineCreateObjectAction({
  objectType: objAppviewArtifact,
  apiName: "migrate-appview-artifact",
  displayName: "Migrate Appview Artifact",
  description: "Records the migration of an appview artifact from the etzhayyim/root monorepo, capturing source revision and byte size.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filePath: reqStr(),
    artifactType: reqStr(),
    byteSize: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
