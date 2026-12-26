#!/usr/bin/env node
import { createStudyflowServer } from '../server.mjs';

const [value = '8787', ...extraArguments] = process.argv.slice(2);
const port = Number(value);

if (value === '--help' || value === '-h') {
  console.log('Usage: studyflow [port]\nDefault: 8787');
} else if (!/^\d+$/.test(value) || port < 1 || port > 65535 || extraArguments.length) {
  console.error('Usage: studyflow [port]\nChoose a port from 1 to 65535.');
  process.exitCode = 1;
} else {
  const host = '127.0.0.1';
  const server = createStudyflowServer();
  server.once('error', (error) => {
    console.error(`Unable to start Studyflow on ${host}:${port}. ${error.message}`);
    process.exitCode = 1;
  });
  server.listen(port, host, () => console.log(`Studyflow is ready at http://${host}:${port}/`));
}
