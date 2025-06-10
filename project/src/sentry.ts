import * as Sentry from '@sentry/react';
import { Integrations } from '@sentry/tracing';

Sentry.init({
  dsn: 'https://examplePublicKey@o0.ingest.sentry.io/0', // Replace with your actual DSN
  integrations: [new Integrations.BrowserTracing()],
  tracesSampleRate: 1.0,
});

export default Sentry;
