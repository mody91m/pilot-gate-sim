# Reviewer GitHub App (DRAFT v0.4, docs only, not built, not installed)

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

## 8. Effective capabilities of "Pull requests: write" (v0.4)
This is NOT a no-merge guarantee for the pull-request surface. Confirmed capabilities (per the reviewer's reading of docs.github.com rest/authentication/permissions-required-for-github-apps): create, edit (title, body, base branch), close and reopen PRs; create, submit and dismiss reviews (so the App could approve, and could dismiss a human REQUEST_CHANGES review); comment; request reviewers; update-branch (needs only Pull requests write; a stolen key can therefore change the head SHA, which voids SHA-bound verdicts and fails closed).
Merge: the REST merge endpoint needs Contents write. This App has Contents read, so it cannot merge through REST.
Pull requests write also grants most Issues mutations on the repo (edit issue, labels, lock, assignees, comments). So "Issues: Read" in section 3 understates the effective surface.
Auto-merge: X-Accepted-GitHub-Permissions is REST only and does not cover the GraphQL auto-merge mutation. Auto-merge needs repo write, which the App lacks, but "auto-merge disabled at repo level" is a REQUIRED install-time setting that the founder verifies, not only a compensating control.
Compensating controls: (1) one reviewer job posts one review and nothing else; (2) the coordinator is the only merger and ignores merges it did not make; (3) the coordinator treats as a BLOCK: PR close, retarget, update-branch changing the head, dismissal of any review, edited verdict, and edit or lock of the linked task issue; (4) head SHA and base SHA recorded in the verdict and compared at merge time; (5) ruleset active with empty bypass list.
Edited-verdict mechanism: at merge time the coordinator re-fetches the review or comment body and compares its hash with the hash recorded when the verdict was first seen; any difference blocks.
Token lifetime: installation tokens live up to 1 hour, so suspension takes effect for new tokens at once and for an already minted token within that hour. The revocation drill asserts that tokens fail after suspension.

## 9. Required properties (design, not built)
- Trusted workflow provenance: the reviewer job runs only from a workflow file on main, triggered by an event the coordinator trusts (comment by the founder-allowlisted id or workflow_dispatch). Never from pull_request_target or workflow_run on PR code.
- Immutable reviewed SHA and base: the verdict contains head SHA and base SHA; any new commit or base change voids it.
- Fork and untrusted execution isolation: PR code is never executed in a job that can read the key. The reviewer reads the diff as data through the API.
- Secret non-exposure: key only in a protected environment secret, masked, never printed, one step, no artifacts, no debug logging.
- Replay protection: a verdict is valid once, for one (PR number, head SHA, base SHA); the coordinator stores the verdict comment id used and refuses a second use.
- Revocation: founder can suspend the App, rotate or delete the key, or uninstall in his own settings; coordinator refuses all verdicts from the App id once a REVOKED marker file is on main. Recovery drill is a required test.
- Fail-closed negative tests (all must be REAL TEST on throwaway PRs before any appointment): verdict from wrong author id; verdict for old SHA; verdict after base change; replayed verdict on a new PR; verdict edited after posting; verdict by the engineer login; App tries to merge (must be refused or ignored); key job triggered from a fork PR (must not start); missing verdict (must refuse); App dismisses a human REQUEST_CHANGES review (block); verdict review body edited after posting (block); auto-merge enable attempt with the repo setting off (must fail).

## 10. Option comparison and recommendation (v0.3)
Option A, write-permission App (this document): machine-verifiable author id, separate identity, but adds a write-capable identity, a private key to guard, and an attack surface (section 8). Cost $0 but needs founder install and key handling.
Option B, read-only independent reviewer: the repo is public, so the reviewer needs NO token and NO permission. It reads the PR and returns its verdict (head SHA, base SHA, verdict, reason) over an authenticated channel (the liaison/founder conversation channel, whose message id is recorded). The coordinator posts the verdict as a SHA-bound comment, labelled single identity, procedural. Pros: no new write identity, no key, nothing to install. Cons: GitHub cannot verify the author of the verdict (it is posted by the shared account), so the control is procedural, and the channel message id is evidence only a human can check.
Recommendation: B now. It adds no attack surface and does not claim independence it does not have. Move to A only when (1) the merge gate is live and passes the section 9 negative tests, (2) the founder wants machine-verifiable separation, and (3) install-time settings (auto-merge off, only the founder has write) are verified. Neither option is independent in the sense of two humans; both are separation of identity and role only.
