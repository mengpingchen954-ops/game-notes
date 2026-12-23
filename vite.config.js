import {defineConfig} from 'vite';
import {cpSync, readFileSync, writeFileSync} from 'node:fs';
import {librarySeed} from './src/librarySeed.js';
import {libraryAttachments} from './src/libraryAttachments.js';
import {backup} from './src/model.js';
import {fileURLToPath} from 'node:url';

export default defineConfig({
  base: '/game-notes/',
  plugins: [{name: 'publish-library', apply: 'build', writeBundle() {
    cpSync('docs', 'dist/docs', {recursive: true});
    const records = structuredClone(librarySeed);
    for (const file of records.flatMap(r => r.attachments)) {
      const path = libraryAttachments[file.id].replace(/^\/game-notes\//, 'public/');
      const bytes = readFileSync(path);
      if (bytes.length !== file.size) throw new Error('附件大小不符 ' + file.name);
      file.data = `data:${file.type || 'application/octet-stream'};base64,${bytes.toString('base64')}`;
    }
    writeFileSync('dist/library-backup.json', backup(records));
  }}],
  build: {assetsInlineLimit: 0, rollupOptions: {input: {
    notes: fileURLToPath(new URL('./index.html', import.meta.url)),
    noFighting: fileURLToPath(new URL('./play/no-fighting/index.html', import.meta.url)),
    noFightingMatch: fileURLToPath(new URL('./play/no-fighting/match.html', import.meta.url)),
    heavenlyExam: fileURLToPath(new URL('./play/heavenly-exam/index.html', import.meta.url))
  }}}
});
