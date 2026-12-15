export const QUESTIONS = [
  {
    id: 'js-closure',
    category: 'JavaScript',
    question: 'What does a JavaScript closure capture?',
    options: [
      'A snapshot of primitive values at compile time only',
      'The lexical environment in which the function was declared',
      'Only global variables declared with var',
      'The call stack frame of the caller at runtime',
    ],
    answerIndex: 1,
    explanation:
      'A closure retains a reference to its outer lexical environment, allowing inner functions to access outer variables even after the outer function returns.',
  },
  {
    id: 'js-event-loop',
    category: 'JavaScript',
    question: 'Which queue runs first after the current JavaScript call stack clears?',
    options: [
      'setTimeout / macrotask queue',
      'requestAnimationFrame callback queue',
      'Microtask queue (Promise callbacks, queueMicrotask)',
      'I/O polling queue',
    ],
    answerIndex: 2,
    explanation:
      'The event loop drains the entire microtask queue (including resolved Promise .then handlers) before moving to the next macrotask.',
  },
  {
    id: 'git-rebase',
    category: 'Git & CI/CD',
    question: 'In GitHub Actions, what triggers a workflow configured with `on: push: branches: [main]`?',
    options: [
      'Any commit pushed to any branch in the repo',
      'Only manually triggered workflow_dispatch runs',
      'Commits pushed directly or merged into the main branch',
      'Opening a draft pull request from main',
    ],
    answerIndex: 2,
    explanation:
      'A push trigger scoped to `branches: [main]` fires whenever new commits are pushed or merged to `main`.',
  },
  {
    id: 'cicd-secrets',
    category: 'Git & CI/CD',
    question: 'How should deployment tokens like VERCEL_TOKEN be provided to a GitHub Actions workflow?',
    options: [
      'Committed inside a .env file in the repository',
      'Hardcoded in .github/workflows/deploy.yml',
      'Stored in GitHub Repository Secrets and referenced via ${{ secrets.* }}',
      'Passed inside package.json scripts',
    ],
    answerIndex: 2,
    explanation:
      'GitHub Secrets encrypt sensitive credentials at rest and mask them in workflow logs when accessed via `${{ secrets.NAME }}`.',
  },
  {
    id: 'web-http-304',
    category: 'Web & HTTP',
    question: 'What does HTTP status code 304 Not Modified indicate?',
    options: [
      'The server encountered a gateway timeout',
      'The cached resource is still valid and need not be re-transmitted',
      'The request payload exceeded the maximum allowed size',
      'The resource has permanently moved to a new domain',
    ],
    answerIndex: 1,
    explanation:
      '304 Not Modified tells the browser or CDN that its cached copy matches the server version (e.g., via ETag or Last-Modified).',
  },
  {
    id: 'web-cors',
    category: 'Web & HTTP',
    question: 'Which HTTP method is used by browsers for a CORS preflight check?',
    options: ['HEAD', 'OPTIONS', 'TRACE', 'CONNECT'],
    answerIndex: 1,
    explanation:
      'Browsers send an HTTP OPTIONS preflight request with Access-Control-Request-* headers before certain cross-origin requests.',
  },
  {
    id: 'devops-prebuilt',
    category: 'DevOps',
    question: 'What does `vercel deploy --prebuilt --prod` do in a CI pipeline?',
    options: [
      'Re-runs the build from scratch on Vercel servers without local artifacts',
      'Deploys the already-compiled `.vercel/output` production build to Vercel',
      'Creates a preview deployment only for pull requests',
      'Deletes the existing production deployment before building',
    ],
    answerIndex: 1,
    explanation:
      '`vercel build --prod` compiles artifacts into `.vercel/output`, and `vercel deploy --prebuilt --prod` uploads and serves that exact build.',
  },
  {
    id: 'devops-lockfile',
    category: 'DevOps',
    question: 'Why do CI pipelines prefer `npm ci` over `npm install`?',
    options: [
      'It skips reading package-lock.json',
      'It installs dependencies strictly from package-lock.json for reproducible builds',
      'It automatically upgrades all major package versions',
      'It disables all lifecycle scripts by default',
    ],
    answerIndex: 1,
    explanation:
      '`npm ci` performs a clean install matching the exact dependency tree in `package-lock.json` and fails if the lockfile is out of sync.',
  },
];

export const CATEGORIES = ['All', ...new Set(QUESTIONS.map((q) => q.category))];
