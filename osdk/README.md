<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kago — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kago-v1`
- **Display Name**: Kago Ride-Dispatch Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kagoRideDispatchToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kagoRideDispatchToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `RideRequest` (PK: `entityId`) — A passenger-initiated request for a ride, tracking lifecycle from creation through dispatch and completion.
- `DriverUnit` (PK: `entityId`) — A registered driver entity with operational status, vehicle details, and dispatch eligibility.
- `DispatchRoute` (PK: `entityId`) — A computed route connecting a pickup point to a dropoff point, assigned to a driver for a ride request.
- `OperatorRunbook` (PK: `entityId`) — An operational procedure document governing dispatch operations, with verification and approval workflow.
- `ServiceManifest` (PK: `entityId`) — A declarative manifest describing route, trigger, KV, and governance configuration for a kago service deployment.
- `AppviewArtifact` (PK: `entityId`) — A build artifact produced from the ClojureScript appview, tracked through migration and validation lifecycle.
