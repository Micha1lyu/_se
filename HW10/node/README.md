# Studyflow

Studyflow is a Traditional Chinese task planner with due dates, priorities, progress statistics, search and filters. The browser stores tasks in `localStorage` for the current site address. This package includes the original HW9 Cloudflare Workers site and a local Node.js launcher.

## Run the app

With Node.js 22 or later, run:

```sh
npx --package hw10-studyflow studyflow
```

Open `http://127.0.0.1:8787/`. To use a different port, add it as the last argument, for example `npx --package hw10-studyflow studyflow 8080`. Stop the server with `Ctrl+C`.

## Import the task model

```sh
npm install hw10-studyflow
```

```js
import { selectTasks } from 'hw10-studyflow';

const tasks = [
  { title: 'Review notes', subject: 'Math', due: '', priority: 'low', completed: false, createdAt: 1 },
  { title: 'Finish lab', subject: 'Science', due: '', priority: 'high', completed: false, createdAt: 2 },
];

console.log(selectTasks(tasks, { filter: 'active', sort: 'priority' })[0].title);
// Finish lab
```

The entry point also exports `localDate`, `validateTask`, `readTasks` and `STORAGE_KEY`. Import `createStudyflowServer` from `hw10-studyflow/server` to start the HTTP server programmatically.

## Cloudflare Workers

From this package's source directory, use `npx wrangler dev` to preview or `npx wrangler deploy` to deploy with your Cloudflare account. The Worker configuration serves the files in `public/`.

MIT licensed. Based on [Studyflow HW9](https://github.com/Micha1lyu/_se/tree/main/HW9).
