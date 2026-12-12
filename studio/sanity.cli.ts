import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: { projectId: '07yapcxw', dataset: 'production' },
  studioHost: 'odflab',
  deployment: { autoUpdates: true },
});
