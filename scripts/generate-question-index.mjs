import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const contentDir = path.resolve('content');
const outputFile = path.resolve('src/content/questionCounts.generated.json');
const subjects = await readdir(contentDir, { withFileTypes: true });
const counts = {};

for (const subject of subjects.filter((entry) => entry.isDirectory())) {
  const ticketsDir = path.join(contentDir, subject.name, 'tickets');
  let ticketDirs;
  try {
    ticketDirs = await readdir(ticketsDir, { withFileTypes: true });
  } catch {
    continue;
  }

  counts[subject.name] = {};
  for (const ticket of ticketDirs.filter((entry) => entry.isDirectory())) {
    const questionsPath = path.join(ticketsDir, ticket.name, 'questions.json');
    try {
      const data = JSON.parse(await readFile(questionsPath, 'utf8'));
      counts[subject.name][ticket.name] = Array.isArray(data.questions) ? data.questions.length : 0;
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
      counts[subject.name][ticket.name] = 0;
    }
  }
}

await writeFile(outputFile, `${JSON.stringify(counts, null, 2)}\n`, 'utf8');
console.log(`Generated question counts for ${Object.values(counts).reduce((sum, tickets) => sum + Object.keys(tickets).length, 0)} tickets.`);
