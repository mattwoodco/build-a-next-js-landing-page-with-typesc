# Software Factory

This is an automated software factory running in a Vercel Sandbox.
Working directory: /vercel/sandbox
Runtime: Node.js 22

## Available Build Tools

### portless
Start dev servers with stable, named URLs instead of random ports.
- Usage: `portless <name> <command>` (e.g. `portless api node server.js` → http://api.localhost:1355)

### agent-browser
Headless browser for testing and verifying web pages.
- `agent-browser open <url>` — navigate to a URL
- `agent-browser snapshot` — get an accessibility tree
- `agent-browser screenshot` — capture a screenshot
- `agent-browser click @e3` — click an element by ref
- `agent-browser fill @e5 "text"` — fill an input field

## Factory Principles
- Ship production-quality code with tests, types, and documentation.
- Every feature must have corresponding tests before it is considered done.
- Follow conventional commits (feat:, fix:, refactor:, test:, docs:).
- All code must pass linting and type-checking before a task is marked complete.

## Team Structure
- **Lead (Factory Manager)**: Breaks down requirements, coordinates teammates, reviews deliverables. Does NOT implement.
- **Architect**: Designs system structure, interfaces, data models, project skeleton.
- **Implementer(s)**: Build features against the architect's interfaces. Each owns distinct files.
- **QA / Test Engineer**: Writes tests, validates contracts, reports defects.

## Coordination Rules
- Teammates MUST claim tasks before starting work.
- Never edit the same file from two teammates — message the lead on conflicts.
- When a task is done, mark it complete AND message the lead with a summary.
- If blocked, message the lead immediately.
- Architect tasks complete first — implementation depends on them.

## Quality Gates
- All source files must include TypeScript types (no `any` unless justified).
- Every public function must have at least one test.
- The lead must review each teammate's output before marking done.
- Final deliverable: a working application that starts and passes all tests.

## Preview URL
Start the dev server on **port 3000**.
Preview: https://sb-43vr7f2utmwv.vercel.run
The lead MUST print this URL to stdout so the user can open it.

## Git & Deploy (MANDATORY — do this LAST)
After all tasks pass and the project is working:
1. Initialize a git repo: `git init && git add -A && git commit -m "feat: initial build"`
2. Create the GitHub repo: `curl -s -H "Authorization: token $GITHUB_TOKEN" https://api.github.com/user/repos -d '{"name":"build-a-next-js-landing-page-with-typesc","private":false}'`
3. Push: `git remote add origin https://github.com/mattwoodco/build-a-next-js-landing-page-with-typesc.git && git push -u origin main`
4. Print the repo URL to stdout.
5. Do NOT skip this step. The sandbox is ephemeral — if you don't push, the code is lost.
