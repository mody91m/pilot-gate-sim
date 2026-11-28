# STATE (pilot-gate-sim, company environment)
Updated: 2026-11-29. Account: mody91m (company-only). Repo is public and holds only non-sensitive experiment data.

- Origin: cleaned copy of the legacy sim repo (history rewritten: author email replaced by noreply, old-account links replaced). Mapping of old to new SHAs: docs/MAPPING.md.
- Restore check: npm test passes 20 of 20.
- Ruleset protect-main re-created from the saved JSON (see decision log).
- Secret scan: local pattern scan, 0 hits. Gitleaks workflow NOT added: it is an external action and needs the founder's yes and a security intake first.
- Public-repo rule: no company memory, correspondence or real project data here.

## Decision log
- 2026-11-29: pushed 27 branches, remote SHAs verified equal to local before this commit.
