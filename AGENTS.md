# Repository instructions

## Project and source of truth

- GitHub repository: https://github.com/lhphucc/echoes-of-nghe-an
- Production branch: `main`.
- Local workspace: `/Users/lhphucc/Desktop/BCTT Final/BCTT-Website`.
- Deployment: Vercel through the existing GitHub Integration.
- GitHub is the official source of project code. Preserve changes from other contributors and uncommitted local work.
- The configured remote uses SSH. If authentication fails, diagnose the existing setup. An authenticated GitHub CLI credential helper may be used for an individual HTTPS fetch or push without exposing credentials or changing the remote.

## Required workflow for every website change

1. Before editing, inspect `git status`, the current branch, remotes, tracking branch and applicable instructions. Fetch the latest GitHub state. Synchronize safely before making changes. Use fast-forward updates when possible. Preserve local changes, including untracked files. If local work overlaps incoming changes, record and safeguard it before integrating. Never reset or overwrite it to get a clean tree.
2. Read the full request and relevant source code. Resolve its scope against the latest repository version. Use installed skills, tools and Creative Web Studio resources when they help the task. Website work activates `creative-web-development-master` for English or Vietnamese requests. Apply specialized design and motion skills as needed.
3. Implement the requested changes directly. Limit edits to the requested content, interface and functionality. Preserve useful existing instructions. Do not add unrelated features, alter unrelated design or rewrite unrelated content.
4. Run the website using its current scripts. Test the affected functions and inspect the actual browser output. For visual changes, capture and inspect the relevant states and viewport sizes, refine observed problems, then recheck. Respect the user's current landscape-desktop scope and reduced-motion behavior. Run the production build and appropriate checks. An instructions-only change needs checks of the instructions and configuration, with a build or browser smoke check where useful.
5. Review `git diff`, `git diff --check`, status and the exact staged diff. Exclude secrets, credentials, raw source recordings, generated build output, dependencies, temporary files and unrelated changes. Stage only task-owned changes. Preserve unrelated local work.
6. Commit with a clear message describing the change. Before pushing, fetch again and account for incoming changes. Integrate safely and re-run affected checks if integration changes the result.
7. For production changes explicitly requested by the user, use `main`. Put unapproved design experiments on a separate branch. When the request is ambiguous about production approval, keep the experiment on its branch while completing reviewable work. This workflow authorizes committing and pushing requested work without asking the user to upload a folder again.
8. Push the intended branch to GitHub using a normal push. Verify the remote commit SHA and branch afterward. If a push is rejected because another contributor updated the branch, fetch and reconcile safely, then retry. Never force push.
9. Inspect GitHub checks, commit statuses and Vercel deployment status when accessible. Follow the deployment associated with the pushed commit to its terminal state when possible. Verify the resulting URL and affected flow when deployment access allows. Report the commit, branch, push outcome and deployment evidence. If access or a failure prevents verification, state that accurately. A successful push alone does not establish a successful deployment.

## Permanent constraints

- Do not overwrite newer work from another member or discard uncommitted work.
- Do not force push, delete the repository, recreate the Vercel project or change the domain.
- Use the existing GitHub-to-Vercel integration. Do not ask the user to manually upload the website folder.
- Handle merge conflicts deliberately, preserving the intent and content of both sides. Safeguard the work and ask only when a real content decision cannot be resolved from the request and source.
- Do not claim deployment succeeded without verification.
- Do not introduce features or changes beyond the user's request.

## Current local commands and deployment configuration

- `npm run dev` serves the local development site.
- `npm run build` creates the production output in `dist`.
- `npm run preview` serves the production output.
- `vercel.json` currently configures `npm ci`, `npm run build` and the `dist` output directory. Inspect the current file before relying on these settings.
- Keep project instructions here so future Codex sessions follow this workflow. Do not move project-specific rules into global instructions.
