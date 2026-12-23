# Sheridan.Aspire.Platform

The Aspire configuration source for the Sheridan templates, packages and skills. See [README.md](README.md).

## Working on issues

The issue is where the work is followed, so say there what is going on, in plain sentences that make sense without the session. Comment with `gh issue comment <n> --body '...'` (or `gh api repos/{owner}/{repo}/issues/<n>/comments -f body='...'`):

- **Starting**: before changing anything, what you take the problem to be, the plan and the branch.
- **Findings**: when something changes the picture (root cause found, can't reproduce, a change of approach or scope), what it is and why.
- **Pull request**: its link, what changed, how it was tested and what was not.
- **Review**: after each Opus round, what it found and what you did about it, in a few lines. The full findings stay on the pull request.
- **Stopping early**: if you stop before the merge (blocked, waiting on a question, giving up), where things stand, where the work is and what is needed to go on.
- **Done**: what merged, and anything left open, with links to follow-up issues.

Report what happened and what you learned, not just the name of the step. Comments can be public: leave out secrets, tokens, subscription and tenant IDs, local paths and personal data. When one change covers several issues, comment on each. These comments are expected, so don't ask before posting them.
