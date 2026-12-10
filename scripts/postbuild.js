import 'dotenv/config';
import { sendTelemetry } from './telemetry.js';

async function run() {
  // QuantAnalytics: build-time telemetry is disabled by default unless explicitly opted in.
  if (process.env.ENABLE_TELEMETRY === '1' && !process.env.DISABLE_TELEMETRY) {
    await sendTelemetry('build');
  }
}

run();
