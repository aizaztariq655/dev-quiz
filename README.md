# DevQuiz

Interactive developer knowledge quiz built with React and Vite, automatically tested and deployed to Vercel via GitHub Actions on every push to `main`.

## Local Development

```bash
npm install
npm test
npm run dev
```

## CI/CD Pipeline

The workflow in `.github/workflows/deploy.yml` runs on every push to `main`:

1. Installs dependencies (`npm ci`)
2. Runs unit tests (`npm test`) and verifies the Vite build (`npm run build`)
3. Pulls Vercel project settings, builds production artifacts (`vercel build --prod`), and deploys (`vercel deploy --prebuilt --prod`)
4. Runs an Apache JMeter load test (`load-tests/dev-quiz-load.jmx`) against the live Vercel site, publishes latency/throughput metrics to the workflow summary, and uploads the HTML report artifact (`jmeter-load-report`)

### Required GitHub Repository Secrets

- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`
