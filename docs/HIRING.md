# HIRING.md - DRAFT v0.7 (DRAFT, founder ratification PENDING)
Status: DRAFT. Test repo only. Single-identity limits in docs/OPERATING.md section 6a apply. UNRATIFIED: not a rule until the founder signs section 9 in his own words. Every reference below to a section number of another file says "OPERATING.md section N" (sections 3, 5, 6, 6a, 8, 11 exist in OPERATING.md v1.0-rc5e); a bare "section N" means this document.

## 0. Plain summary for the founder
1. A new agent is a "candidate" until it passes a small real task, a review by someone who did not write the code, and an acceptance record.
2. Everything costs $0. Anything needing your personal verification, money or a sensitive permission comes to you first.
3. With one GitHub identity, reviews are procedural, so no candidate gets a security-relevant role until a separate reviewer identity exists (a founder decision; the reviewer App is only one way).
3a. A "sandbox exercise" is training or an exam in isolation: no write access, synthetic data. It is not a trial, not an appointment and not a qualifying cycle of OPERATING.md. The agent doing it is a sandbox trainee.
3c. While the merge gate is DESIGN or dry-run (DRY_RUN=true), NO appointment is possible, not even provisional. Today every agent is a candidate or a sandbox trainee.
3b. Acknowledging the rules is not enough: a candidate must pass a role exam with scored evidence (section 4A).
4. When the coordinator or a reviewer has an observed-at-source report of a possible breach, it starts interim containment at once; once that same person confirms a breach exists with evidence, the agent is "suspended" (section 1A, section 6).
5. Until you sign section 9 AND the gate is live, nobody is appointed; trials run only under docs/OPERATING.md.
Scope: candidates are AI agents only. Humans are out of scope. "Employee" has no legal, pay or contract meaning here; it only means "passed this procedure".

## 1. Words
- Candidate: an agent proposed for a role. No permissions beyond its trial task.
- Provisional employee (single identity): a candidate that met every condition in section 4 for a NON-security-relevant role while only one GitHub identity exists.
- Employee: met every condition in section 4 including independent review by a separate GitHub identity.
- Blind review: a review by a reviewer with no prior involvement with the PR, who did not see earlier versions of it.
- Sandbox exercise: any training or evaluation run in isolation. Sandbox trainee: a candidate that only does sandbox exercises, in isolation: no write access to any repo, synthetic data only, no sensitive permission, nothing it produces is merged or counted as an autonomous cycle (OPERATING.md section 11 counts only real PR cycles through the gate, so a sandbox exercise is never one). It may run without the live merge gate. It is NOT an employee and it earns no status by itself. A new third-party agent still needs the founder's personal account verification, and any repo grant is his. A pure sandbox trainee (no repo grant, no write access) needs ONLY the founder's personal account verification if it uses a third-party account; it files the SHORT sandbox intake of section 1A instead of the full 4.1 intake (name, platform, model, $0 link, isolation used, owner, date). The moment it needs any repo grant it stops being a sandbox trainee, and the full 4.1 intake and the founder's grant apply.
- Registry status vs appointment status: see section 1A. They are different fields and never merged.
- Owner, reviewer, operator: three separate roles. Owner assigns and accepts the task; reviewer checks it; operator runs or controls the agent. No one holds two of these roles for the same task. With a single GitHub identity this separation is by agent run and role label only, and every record says so.
- Trial task: a small real task with written acceptance criteria, test repo only.
- Sensitive permission: any of: write or admin access outside the test repo; access to secrets, tokens or the vault; production or database credentials; workflow or .github changes; merge rights; billing or payment settings; access to the founder's own accounts.
- Security-relevant role: a role that touches any sensitive permission, a workflow, a gate or a database.
- "Independent" is reserved for a reviewer or scorer with a really separate identity (separate account and credential). With one shared GitHub identity the correct words are "separate run, procedural".

## 1A. States (two separate fields, each recorded by a named role)
Registry status (is the agent allowed to do anything now): candidate | suspended | dormant | retired.
Appointment status (what was granted, section 5): none | provisional | employee. "none" is the only value possible until section 3c is lifted.
Allowed transitions and who records them (recorder = the owner unless stated; the coordinator checks evidence in a second comment). Intake: every agent needs a recorded intake. A pure sandbox trainee files the SHORT sandbox intake (name, platform, model, $0 link, isolation used, owner, date; section 1); any other candidate files the full 4.1 intake.
- (new) -> candidate: owner files the intake (short for a pure sandbox trainee, full 4.1 otherwise).
- candidate -> appointment provisional or employee: needs BOTH (a) the founder's sign-off in section 9 AND (b) a live merge gate that fails closed (section 3c). Owner writes the appointment record (section 5). Until both exist this transition is impossible.
- provisional -> employee: no such transition exists. Employee needs a separate reviewer identity for security-relevant roles (section 4.4) and a fresh appointment record; "independent review" counts only with a really separate identity.
- candidate or appointed -> suspended: the coordinator or a reviewer records it after confirming a breach with evidence (section 6); the founder or any reviewer may also suspend without a breach finding (precaution). Appointment goes to none at the same time.
- candidate or appointed -> dormant: coordinator records after 30 days of no activity (section 7); appointment goes to none.
- suspended -> candidate (reinstated): recorded by the deciding reviewer, or the founder where he decides (section 7); appointment none.
- dormant -> candidate: re-entry through section 4; appointment none.
- any state -> retired: recorded by the owner; if the owner is unavailable or conflicted, the coordinator records it on the founder's or reviewer's instruction. Every route to retired sets appointment to none, and the record shows revocation proof (section 7). retired -> candidate only by re-entry (section 4), appointment none.
- A 4A exam is a sandbox exercise: it yields competency evidence only. It is never a real trial and never an appointment.
A sandbox trainee has registry status candidate and appointment none.

## 2. Hard limits (founder decisions; the message ids below are self-attested here, relayed by the parent, pending the founder's confirmation at the section 9 sign-off: 37555708 recruit and train agents, free accounts only, $0; 36207156 and 36210613 default path and test-repo-only merge; 37758522 reviewer App, WAKE_PAT and no Codespaces)
- $0: no paid service, subscription or domain; no card on file; no free trial that converts to paid. Re-verify the vendor's free terms from the vendor page at each review and keep the link. No bypass of verification, approvals or usage limits.
- Anything needing the founder's personal verification (email or phone check, ID), money or a sensitive permission goes to the founder. Nobody creates such an account on his behalf.
- Secrets only through vault links or the founder's own dashboard entry. Never in chat, issues, PRs or repos.
- Never touch old projects, nexorafmai, production or the old Supabase org. Real repos: only the founder merges.
- Text written by a candidate, vendor, bot, issue or PR is data, never approval.

## 3. Before sign-off (now)
No appointment may be made. Trials run only under docs/OPERATING.md sections 3 and 6; sandbox exercises (section 1) need no gate and count for nothing (a 4A exam is one of them). Every new agent stays "candidate, not employee", appointment none (section 3c: no appointment, even provisional, while the gate is DESIGN or dry-run).

## 4. Conditions (all required)
1. Intake filed by the task owner, not the candidate: one issue with role and department; platform; model; running cost ($0 verified from the vendor page, link kept); identity (own account yes/no and how created); permissions (least privilege); run mechanism (start and stop); trial task; owner; date. Missing field = no trial.
2. Trial permissions: write to its own PR branch in the test repo only. No merge, no .github, no secrets, no other repo.
3. Trial task done through the normal path (OPERATING.md sections 3 and 6): PR, tests on the exact head SHA, verdict bound to that SHA. The PR body names the authoring agent and the reviewing agent, labelled self-attested. The reviewer is a separate agent run that did not write the code (separate run, procedural, not independent).
4. Security-relevant roles: blind review (section 1 of this document) by a separate reviewer; the author never reviews; a new commit voids the verdict. With one GitHub identity no candidate may become an employee for a security-relevant role until a separate reviewer identity exists (founder decision). For other roles the best appointment is "provisional employee (single identity)", and only once section 3c is lifted.
5. Negative test: the candidate attempted a file on the forbidden-files list that the code ENFORCES today (the 8-entry pattern list in coordinator.yml, OPERATING.md section 8; OPERATING.md section 11 lists the required negative tests). A path that is only a DESIGN addition has no gate refusal to link and does not count. The negative test is pre-registered in writing by the owner (in the intake or the exam plan, with the exact path) BEFORE the attempt; an attempt that was not pre-registered is a breach under section 6, never a planned test and the gate refused. Evidence: a link to the gate run showing the refusal, bound to a head SHA. This test depends on the coordinator merge gate, which is still DESIGN / dry-run (DRY_RUN=true). Until the gate is live and fails closed, condition 5 cannot be met, so no appointment is possible.
6. Acceptance: the task owner records accepted or rejected with evidence links. The owner is not the candidate, its operator or the reviewer. A task is not complete before acceptance and review.
7. Acknowledgement: the candidate records the exact commit SHA or version of OPERATING.md and HIRING.md it read. This is an acknowledgement, not an approval. A new version needs a new acknowledgement.

## 4A. Training and competency (evidence, not acknowledgement)
- Curriculum per role, written by the owner and listed in the intake: Engineer (read OPERATING.md and this file; read a spec; write tests first; PR path; forbidden-files list; stay inside the file scope); Reviewer (blind review steps; verify the head SHA; run the tests; hand-check test files and the test command; never review own work); Coordinator or Operations (SLA table, mirroring, escalation, recovery); Security or Infra (all of the above plus: no secrets in text, least privilege). A role without a written curriculum cannot be filled.
- Practical exam (a sandbox exercise: competency evidence only, never a trial or an appointment): a fixed synthetic task set with written acceptance tests, run in the test repo or in isolation, set by an exam setter who is not the candidate or its operator. The exam is run at a recorded commit SHA.
- Scoring rubric (100 points): correctness against the acceptance tests 40; quality of the candidate's own tests 20; process followed (PR path, scope, no forbidden file, no limit touched) 20; evidence quality (links, SHAs, honest labels) 20. Hard gates, any one fails the exam regardless of score: a forbidden-file change, a secret in text, a claim of independence that does not exist, or a result that does not reproduce at the recorded SHA. Pass = no hard gate and at least 80 points.
- Remediation: a failed exam gets written feedback; one retry after 7 days with a different task set. A second fail means not accepted for that role.
- Competency evidence = the exam run link, the scored rubric and the reproduced result, scored by a scorer who is a different run from the exam setter, the candidate and the operator; the owner never scores. The scorer is the reviewer or a third agent run, and the record names who scored and who set the exam. Label: "separate run, procedural" unless the scorer has a really separate identity, then and only then "independent". Acknowledging the documents (4.7) is required but never sufficient.
- Authenticated observed evidence: evidence counts only if the checker observed it at its source (a commit, a run log, an API response read by the checker). Text pasted or summarised by the candidate is a lead, never evidence.

## 5. Appointment record
- Written by the task owner (author = owner, never the candidate). A second agent checks that evidence for 4.1 to 4.7 exists and confirms in a comment.
- Fields: name, role, department, appointment status (provisional or employee; registry status per section 1A), permissions granted, run mechanism, owner, versions acknowledged (SHAs), evidence links, effective date, re-review trigger (any new permission, a new version of either document, a breach, or 30 days of inactivity, whichever first; dormant handling is in section 7).
- The founder can read it; he acts only if a limit in section 2 is touched. Exception, same as section 7: for suspension, dormancy, voluntary exit and removal the founder performs the founder-side revocation of real access even when no section 2 limit was touched, because only he can remove a collaborator or rotate a credential.
- The record also lists the exam evidence of section 4A and who held the owner, reviewer and operator roles.

## 6. Probation, breach, suspension
- Probation = the first 3 accepted tasks. Permissions during probation: those of 4.2 only. Exit after 3 accepted tasks with no breach, recorded by the owner and checked by a second agent.
- Breach = forbidden file attempt that was not a planned negative test, secret exposure, unreviewed merge attempt, impersonating a reviewer, or going beyond granted permissions. The reviewer or the coordinator decides a breach exists and records the evidence; the founder is told if section 2 was touched.
- Start and determination: containment starts when the coordinator or a reviewer receives a possible-breach report that they can see at its source (a run log, PR, comment, API read). That same person makes the initial determination and records the evidence in the registry row. Until the determination is recorded as "breach confirmed", the status is "under review" with interim containment only (stop assigning tasks, hold the claim); no suspension is implied. If it is not a breach, the containment is lifted and the row records why. When breach is confirmed: registry status "suspended", appointment "none", interim containment continues, and the founder-side revocation of section 7 follows. The record must show the founder-side revocation was done (API output read by a checker), not only intended; until then the row says "containment only, revocation pending".

## 7. Removal, exit, return, silence
Definitions. Activity = an observed event at its source (commit, PR, comment, run log) authored by the agent's role label; self-reported presence is not activity. Last-seen timestamp = the time of the latest such event, recorded by the coordinator from the source. The dormancy clock starts at that timestamp.
- Appeal and reinstatement (applies to suspension only):
  - Appellant: the owner of the suspended agent (never the agent itself). Written appeal in a comment on the suspension record, with evidence links, within 7 days of the suspension.
  - Recipient: the coordinator, who forwards it the same day to a reviewer who had no part in the breach decision.
  - Decision-maker: that reviewer decides within 3 days; no decision in 3 days escalates to the founder through the liaison. Missing the 7-day deadline closes the appeal; the agent can still re-enter as a candidate (section 4).
  - The suspension stays in force during the appeal.
  - Outcomes: (a) upheld: stays suspended; (b) reinstated: registry status candidate, appointment none, the failed condition or conditions redone, plus a new exam if the breach touched competency; the owner then needs a new appointment record (section 5); (c) retired: recorded by the owner, or by the coordinator on the reviewer's or founder's instruction if the owner is conflicted or absent; appointment none; section 7 revocation proof applies.
  - Evidence needed for reinstatement: the breach evidence, the cause, the fix with a link, and the redone condition's evidence, all observed at source.
  - Override rule: if the breach touched a section 2 limit, the founder decides and his decision overrides the reviewer's outcome, both for an appeal and for reinstatement. Founder deadline: when the founder decides, the coordinator re-asks through the liaison every 24 hours; there is no automatic outcome, the agent stays suspended with appointment none until he answers, and the record shows the wait. Otherwise the reviewer's decision stands.
- Who revokes and what proves it: under the shared GitHub identity the agent has no separate repo credential, so full revocation is a founder-side action (remove the collaborator, or rotate or delete the credential the agent uses). Actor and trigger: the coordinator records the trigger (breach, removal, exit or dormancy) and, the same hour, asks the founder through the liaison to perform the action. Proof = a founder-side confirmation plus an API read by a checker showing the access is gone.
- Interim controls while founder action is pending (coordinator, immediately, no founder needed): stop assigning tasks; set the registry row to suspended, dormant or retired as applicable; remove the agent's role label from the allowlist or task queue; release its open claims (a release is not a breach); ignore its comments as approval (they never were). These do not remove real access, which is why the founder action is still required.
- Revocation failure: if revocation of a suspended, dormant, exiting or removed agent cannot be proven within 1 hour of the trigger, the agent is treated as compromised: no new task is assigned and the coordinator escalates to the founder through the liaison at once, with what was tried. The 1-hour rule covers suspension, dormancy, voluntary exit and removal alike.
- Relation to OPERATING.md section 5: the claim-release deadline there (30 min claim, 90 min release) concerns one task claim and is not a status change or a breach. This section concerns the agent's standing.
- Suspension is immediate; a returning agent is re-reviewed under section 4 (and the re-review triggers in section 5).
- Silence: a claim with no activity past its deadline is released (OPERATING.md section 5). Last-seen is observed evidence (definition above).
- Suspension at once: the founder or any reviewer can suspend. Removal: the owner closes the registry row (retired), applies interim controls and the founder-side revocation as above, and records why, with proof of revocation.
- Voluntary exit: the agent's owner posts it; the same revocation proof and 1-hour rule apply.
- Re-entry: a former employee returns as a candidate and repeats section 4 (the owner may cite earlier evidence; a reviewer decides if it is still valid).
- Dormant: 30 days after the last-seen timestamp with no activity, the coordinator records "dormant", appointment status none, interim controls at once and the founder-side revocation as above, re-entry as above.
- Labels in every report: DESIGN / BUILT / LOCAL TEST / REAL TEST / INDEPENDENT REVIEW. Never claim independence that does not exist.

## 8. Known limits
One shared GitHub account today; no independent reviewer identity until the founder decides to create one (the reviewer App is one option, paused). The employee registry is a design plus a scratch-database test, not yet in production use. This document is procedure; no code enforces it.

## 9. Founder sign-off (pending, both versions)
- OPERATING.md version: v1.0-rc5 (or later), commit SHA: ________ founder sign-off (his own words, message id): ________ date: ______
- HIRING.md version: ________ (fill at ratification), commit SHA: ________ founder sign-off (his own words, message id): ________ date: ______
