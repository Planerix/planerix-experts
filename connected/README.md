# Planerix Outcomes 1.4 · local MCP preview

Separate from the Personal ZIPs. This owner-only stdio process stores anonymous monthly KPI reviews on one trusted device. It checks active organization ownership with Planerix on every tool call. It does not import CRM data, synchronize the local database, train a model or read a production vector collection. Tested against simulated membership responses. Live account acceptance is pending.

## Run on a trusted host

Use Node 22.16 or later with node:sqlite. In this directory run `npm ci --ignore-scripts` and `npm test`. Configure your MCP client to launch `node` with the absolute path of server.mjs as its only argument. Supply these environment variables privately through the host's secret manager.

- PLANERIX_TOKEN — existing short-lived Planerix owner access token. No login or token refresh is provided. Never paste credentials into chat or commit them.
- PLANERIX_ORG — organization UUID.
- PLANERIX_PRODUCT — beauty, rest or leg.
- PLANERIX_BRANCH — a stable anonymous location alias such as B1. Set a distinct alias per location. This is a local partition, not a server-verified branch permission.

Only the bearer credential and organization identifier go to the Planerix membership endpoint. A failed membership check blocks every operation. The tool responses contain business amounts visible to the MCP client and its model. Require interactive host confirmation for writes and deletes. The confirmed field alone cannot prove human approval.

## Workflow

Use planerix_review_outcome to preview a journal entry. Use planerix_save_outcome with the exact entry and confirmed=true to insert it. Use planerix_list_outcome to read current entries. Use planerix_delete_outcome with the exact entry and confirmation to remove a revision before replacing it. This process has no listener. Local SQLite at ~/.planerix-outcomes/reviews.sqlite is unencrypted. Use a private OS account and encrypted storage. Revoking access blocks MCP calls but does not erase the file. To purge all local history, stop the process and remove that database and its sidecars and retained backups.

One monthly observation per action within a product and location. Use the same organization, test definition and comparable windows throughout. Export from the offline journal for the entry format. The six-dimensional numeric vector represents baseline, target, gap, scale, relevance and fit. Cosine ranking uses only earlier verified months with known guardrails. Priority uses smoothed target attainment across all such months. No outcome enters the similarity vector. Scores are exploratory.

## 1.4 · Optional persistent local vector index

The default is SQLite only. For a dedicated private Qdrant instance bound to 127.0.0.1:6333 on the same host, opt in with PLANERIX_LOCAL_QDRANT=1. Use PLANERIX_LOCAL_QDRANT_KEY for its key if required. Reserve collection planerix_outcomes_v14 for this process. Do not share it with untrusted clients. Use one process per database. Network access to F and bundled server credentials are not required.

Verified records with known guardrails are indexed on save. Qdrant receives a random identifier and six derived numbers, which may reveal business information. No report text or organization identifier is included. Only IDs in the authorized SQLite journal are eligible for search. Re-save a prior record unchanged to index it. A pending result indicates a local save that needs an identical retry. Deleting an indexed record requires the same Qdrant instance. For complete removal, clear the dedicated vector collection and its backups as well as local storage. Credentials are checked against Planerix for each operation. No automatic OAuth login or remote hosting is included.
