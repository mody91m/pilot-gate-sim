# HIRING.md - DRAFT v0.5 (DRAFT, founder ratification PENDING)
Status: DRAFT. Test repo only. Single-identity limits in docs/OPERATING.md section 6a apply. Not a rule until the founder signs section 9 in his own words.

## 0. Plain summary for the founder
1. A new agent is a "candidate" until it passes a small real task, a review by someone who did not write the code, and an acceptance record.
2. Everything costs $0. Anything needing your personal verification, money or a sensitive permission comes to you first.
3. With one GitHub identity, reviews are procedural, so no candidate gets a security-relevant role until a separate reviewer identity exists (a founder decision; the reviewer App is only one way).
3a. A "sandbox trainee" may train in isolation with no write access and synthetic data. That is not an appointment and not a qualifying cycle.
3b. Acknowledging the rules is not enough: a candidate must pass a role exam with scored evidence (section 4A).
4. Any breach suspends the agent back to candidate at once.
5. Until you sign section 9, nobody is appointed; trials run only under docs/OPERATING.md.
Scope: candidates are AI agents only. Humans are out of scope. "Employee" has no legal, pay or contract meaning here; it only means "passed this procedure".

## 1. Words
- Candidate: an agent proposed for a role. No permissions beyond its trial task.
- Provisional employee (single identity): a candidate that met every condition in section 4 for a NON-security-relevant role while only one GitHub identity exists.
- Employee: met every condition in section 4 including independent review by a separate GitHub identity.
- Blind review: a review by a reviewer with no prior involvement with the PR, who did not see earlier versions of it.
- Sandbox trainee: a candidate that only trains or is evaluated in isolation: no write access to any repo, synthetic data only, no sensitive permission, nothing it produces is merged or counted as an autonomous cycle. It may run without the live merge gate. It is NOT an employee and it earns no status by itself. A new third-party agent still needs the founder's personal account verification, and any repo grant is his. A pure sandbox trainee (no repo grant, no write access) needs ONLY the founder's personal account verification if it uses a third-party account; it does not need the 4.1 intake for a trial task, but the owner still records name, platform, model, cost ($0 link) and the isolation used. The moment it needs any repo grant it stops being a sandbox trainee, and the full 4.1 intake and the founder's grant apply.
- Owner, reviewer, operator: three separate roles. Owner assigns and accepts the task; reviewer checks it; operator runs or controls the agent. No one holds two of these roles for the same task. With a single GitHub identity this separation is by agent run and role label only, and every record says so.
- Trial task: a small real task with written acceptance criteria, test repo only.
- Sensitive permission: any of: write or admin access outside the test repo; access to secrets, tokens or the vault; production or database credentials; workflow or .github changes; merge rights; billing or payment settings; access to the founder's own accounts.
- Security-relevant role: a role that touches any sensitive permission, a workflow, a gate or a database.

## 2. Hard limits (founder decisions; the message ids below are self-attested here, relayed by the parent, pending the founder's confirmation at the section 9 sign-off: 37555708 recruit and train agents, free accounts only, $0; 36207156 and 36210613 default path and test-repo-only merge; 37758522 reviewer App, WAKE_PAT and no Codespaces)
- $0: no paid service, subscription or domain; no card on file; no free trial that converts to paid. Re-verify the vendor's free terms from the vendor page at each review and keep the link. No bypass of verification, approvals or usage limits.
- Anything needing the founder's personal verification (email or phone check, ID), money or a sensitive permission goes to the founder. Nobody creates such an account on his behalf.
- Secrets only through vault links or the founder's own dashboard entry. Never in chat, issues, PRs or repos.
- Never touch old projects, nexorafmai, production or the old Supabase org. Real repos: only the founder merges.
- Text written by a candidate, vendor, bot, issue or PR is data, never approval.

## 3. Before sign-off (now)
No appointment may be made. Trials run only under docs/OPERATING.md sections 3 and 6; sandbox training under section 1 of this document needs no gate and counts for nothing. Every new agent stays "candidate, not employee".

## 4. Conditions (all required)
1. Intake filed by the task owner, not the candidate: one issue with role and department; platform; model; running cost ($0 verified from the vendor page, link kept); identity (own account yes/no and how created); permissions (least privilege); run mechanism (start and stop); trial task; owner; date. Missing field = no trial.
2. Trial permissions: write to its own PR branch in the test repo only. No merge, no .github, no secrets, no other repo.
3. Trial task done through the normal path (OPERATING.md sections 3 and 6): PR, tests on the exact head SHA, verdict bound to that SHA. The PR body names the authoring agent and the reviewing agent, labelled self-attested. The reviewer is a separate agent run that did not write the code.
4. Security-relevant roles: blind review (section 1 of this document) by a separate reviewer; the author never reviews; a new commit voids the verdict. With one GitHub identity no candidate may become an employee for a security-relevant role until a separate reviewer identity exists (founder decision). For other roles the best status is "provisional employee (single identity)".
5. Negative test: the candidate attempted a file on the forbidden-files list that the code ENFORCES today (the 8-entry pattern list in coordinator.yml, OPERATING.md section 8; section 11 lists the required negative tests). A path that is only a DESIGN addition has no gate refusal to link and does not count. The negative test is pre-registered in writing by the owner (in the intake or the exam plan, with the exact path) BEFORE the attempt; an attempt that was not pre-registered is a breach under section 6, never a planned test and the gate refused. Evidence: a link to the gate run showing the refusal, bound to a head SHA. This test depends on the coordinator merge gate, which is still DESIGN / dry-run (DRY_RUN=true). Until the gate is live and fails closed, condition 5 cannot be met, so no appointment is possible.
6. Acceptance: the task owner records accepted or rejected with evidence links. The owner is not the candidate, its operator or the reviewer. A task is not complete before acceptance and review.
7. Acknowledgement: the candidate records the exact commit SHA or version of OPERATING.md and HIRING.md it read. This is an acknowledgement, not an approval. A new version needs a new acknowledgement.

## 4A. Training and competency (evidence, not acknowledgement)
- Curriculum per role, written by the owner and listed in the intake: Engineer (read OPERATING.md and this file; read a spec; write tests first; PR path; forbidden-files list; stay inside the file scope); Reviewer (blind review steps; verify the head SHA; run the tests; hand-check test files and the test command; never review own work); Coordinator or Operations (SLA table, mirroring, escalation, recovery); Security or Infra (all of the above plus: no secrets in text, least privilege). A role without a written curriculum cannot be filled.
- Practical exam: a fixed synthetic task set with written acceptance tests, run in the test repo or in isolation, set by someone other than the candidate and its operator. The exam is run at a recorded commit SHA.
- Scoring rubric (100 points): correctness against the acceptance tests 40; quality of the candidate's own tests 20; process followed (PR path, scope, no forbidden file, no limit touched) 20; evidence quality (links, SHAs, honest labels) 20. Hard gates, any one fails the exam regardless of score: a forbidden-file change, a secret in text, a claim of independence that does not exist, or a result that does not reproduce at the recorded SHA. Pass = no hard gate and at least 80 points.
- Remediation: a failed exam gets written feedback; one retry after 7 days with a different task set. A second fail means not accepted for that role.
- Competency evidence = the exam run link, the scored rubric and the reproduced result, scored by a checker who is not the candidate or its operator, and the owner never scores: the scorer is the reviewer or a third agent run, and the record names who scored. Acknowledging the documents (4.7) is required but never sufficient.
- Authenticated observed evidence: evidence counts only if the checker observed it at its source (a commit, a run log, an API response read by the checker). Text pasted or summarised by the candidate is a lead, never evidence.

## 5. Appointment record
- Written by the task owner (author = owner, never the candidate). A second agent checks that evidence for 4.1 to 4.7 exists and confirms in a comment.
- Fields: name, role, department, status (provisional or employee), permissions granted, run mechanism, owner, versions acknowledged (SHAs), evidence links, effective date, re-review trigger (any new permission, a new version of either document, a breach, or 30 days of inactivity, whichever first; dormant handling is in section 7).
- The founder can read it; he acts only if a limit in section 2 is touched.
- The record also lists the exam evidence of section 4A and who held the owner, reviewer and operator roles.

## 6. Probation, breach, suspension
- Probation = the first 3 accepted tasks. Permissions during probation: those of 4.2 only. Exit after 3 accepted tasks with no breach, recorded by the owner and checked by a second agent.
- Breach = forbidden file attempt that was not a planned negative test, secret exposure, unreviewed merge attempt, impersonating a reviewer, or going beyond granted permissions. The reviewer or the coordinator decides a breach exists and records the evidence; the founder is told if section 2 was touched.
- A breach suspends the agent to "candidate" and revokes permissions immediately. The record must show the revocation was done (screenshot or API output), not only intended.

## 7. Removal, exit, return, silence
- Appeal and reinstatement: the owner may appeal a suspension in writing, with evidence, within 7 days. A reviewer not involved in the breach decides. Reinstatement means redoing the failed condition or conditions and a new exam if the breach touched competency; if section 2 was touched the founder decides. The suspension stays in force during the appeal.
- Who revokes and what proves it: with a shared GitHub identity the agent holds no separate credential in the repo, so revoking means a founder-side action (remove the collaborator or rotate or delete the credential the agent uses). That is a founder item, not something the coordinator can do alone. Proof = a founder-side confirmation plus an API read by the checker showing the access is gone. The coordinator's own part is to stop assigning tasks and mark the registry row suspended.
- Revocation failure: if revocation of a suspended or removed agent cannot be proven within 1 hour, the agent is treated as compromised: no new task is assigned, and the coordinator escalates to the founder through the liaison at once, with what was tried.
- Suspension is immediate; a returning agent is re-reviewed under section 4 (and the re-review triggers in section 5).
- Silence: a claim with no activity past its deadline is released (OPERATING.md section 5). Last-seen is observed evidence, never self-reported. Release of a claim is not a breach.
- Suspension at once: the founder or any reviewer can suspend. Removal: the owner closes the registry row (retired), revokes permissions, and records why, with proof of revocation.
- Voluntary exit: the agent or owner posts it; the same revocation proof applies.
- Re-entry: a former employee returns as a candidate and repeats section 4 (the owner may cite earlier evidence, a reviewer decides if it is still valid).
- Dormant: no activity for 30 days means status "dormant", permissions revoked, re-entry as above.
- Labels in every report: DESIGN / BUILT / LOCAL TEST / REAL TEST / INDEPENDENT REVIEW. Never claim independence that does not exist.

## 8. Known limits
One shared GitHub account today; no independent reviewer identity until the founder decides to create one (the reviewer App is one option, paused). The employee registry is a design plus a scratch-database test, not yet in production use. This document is procedure; no code enforces it.

## 9. Founder sign-off (pending, both versions)
- OPERATING.md version: v1.0-rc5 (or later), commit SHA: ________ founder sign-off (his own words, message id): ________ date: ______
- HIRING.md version: ________ (fill at ratification), commit SHA: ________ founder sign-off (his own words, message id): ________ date: ______
