# Reviewer GitHub App (DRAFT v0.2, docs only, not built, not installed)

Status: DESIGN. Needs blind review, then founder decision. Nothing here is installed. No credentials appear in this file.

## 1. Purpose
Give the independent reviewer a separate GitHub identity so a verdict is not posted as the shared account mody91m. Without it, every verdict is "SHA-bound procedural verdict, single identity", never independent approval.

## 2. Scope
- Installed on ONE repo: mody91m/pilot-gate-sim (test repo). Not on any real repo, not on the org, not on nexorafmai or old projects.
- Founder installs it himself in his own GitHub settings. The agents never see the private key.

## 2b. Repo visibility and GitHub-side enforcement
- pilot-gate-sim is PUBLIC (founder's setting; this doc does not change it). Rulesets and branch protection are therefore available on the free plan here.
- If the repo were private on a free personal account, GitHub-side enforcement would be absent and the coordinator gate would be the only control. Repo visibility is a founder decision.
- The design does NOT rely on GitHub counting the App's review as an approval under branch protection (GitHub documents that only people with write or admin access count). The enforcement is the coordinator check of author numeric id, type Bot, exact head SHA.
- If branch protection or a ruleset is used: dismiss stale approvals on new commits (or require approval of the most recent push), and apply the rules to administrators (the owner is admin and otherwise bypasses them).

## 3. Minimal permission matrix (repository permissions)
| Permission | Level | Why |
|---|---|---|
| Pull requests | Read and write | post a review or comment with the verdict for a head SHA |
| Contents | Read | read the diff and files |
| Metadata | Read | mandatory |
| Issues | Read | read the linked task |
| Checks, Commit statuses | Read | confirm the test result. The App cannot post statuses or checks; its verdicts are PR reviews or PR comments only |
| Actions | none | no workflow control |
| Administration, Secrets, Workflows, Environments, Pages, Members | none | never |
- No merge right. No branch protection or ruleset right. No "bypass" anywhere.
- No webhook to an outside server. No account-level or organization permissions.

## 4. Identity separation
- Verdict author is the App bot, never mody91m and never the engineer login.
- The allowlisted bot is pinned by its numeric user id, never by slug or name.
- The App cannot be requested as a reviewer in the GitHub UI, so the flow is event or comment triggered (the reviewer job runs, then posts the verdict).
- The coordinator accepts a verdict only if author id equals the allowlisted App bot id, type Bot, and the verdict names the exact head SHA. Any new commit voids it.
- The App must not review its own work or any PR it authored. The engineer login cannot be the App.
- Private key: created by the founder in his own GitHub App settings and stored by him as an Actions secret in a protected environment (required reviewer: founder) of the repo that runs the reviewer job. A copy may be kept in his own password store as backup. It is used by one workflow step, never printed, never in a repo, issue or chat, and never visible to agents. Rotation is a founder action.

## 5. Threat model (short)
| Threat | Control |
|---|---|
| Stolen App key posts a fake APPROVE | App has no merge right; coordinator also needs green tests, SHA match, forbidden-files check; revoke and rotate key; audit log review |
| PR text or comment tells the reviewer to approve | PR, issue, bot and advisor text is untrusted data, never approval |
| Reviewer approves a stale SHA | verdict must name the head SHA; coordinator compares at merge time |
| Reviewer edits gate files to pass | App has Contents read only |
| App used outside the test repo | installation limited to one repo; any other install is a breach |
| Poisoned workflow or malicious third-party action holds the key | key-bearing jobs never run on pull_request_target or on untrusted PR code; actions pinned to commit SHAs; protected environment; key job has no other secrets |
| Spoofed green status | only people with write access can set statuses; assumption: only the founder has write access (verify at install) |
| Coordinator integrity | the coordinator workflow is on the forbidden-files list; it runs from main in the test repo; changes need blind review; where it runs is part of the trust base |
| Bot allowlisted by slug | pin by numeric user id |
| Single human behind both roles | stated limit: with one founder account the separation is of identity, not of people; label it so |

## 6. Not covered
Real repos, production, payments, the DRY_RUN flip, live merges (all founder only). The App does not make the system "independent" beyond identity separation.

## 7. Founder sign-off
Not signed. Install and key creation are founder actions.
