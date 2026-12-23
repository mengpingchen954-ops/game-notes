import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {librarySeed} from '../src/librarySeed.js';
import {libraryAttachments} from '../src/libraryAttachments.js';
import {backup,parseBackup,noteAttachments,loadLibrary,localLibrary} from '../src/model.js';

test('published notes fill old libraries without duplicating edits or undoing later deletions',()=>{
  const read=text=>loadLibrary({localStorage:{getItem:()=>text}});
  assert.deepEqual(read(null).records,librarySeed);
  const edited={...librarySeed[0],title:'仅本机修改'};
  const extra={...edited,id:'local-only'};
  const {records}=read(backup([edited,extra]));
  assert.deepEqual(records,[edited,extra,...librarySeed.slice(1)]);
  const afterDelete=records.slice(1);
  assert.deepEqual(read(localLibrary(afterDelete)).records,afterDelete);
  assert.deepEqual(read('invalid').records,librarySeed);
  assert.ok(read('invalid').error);
});

test('published notes round trip and every attachment has an intact downloadable copy',()=>{
  assert.deepEqual(parseBackup(backup(librarySeed)),librarySeed);
  const ids=[];
  for(const record of librarySeed){
    for(const file of record.attachments){
      ids.push(file.id);
      const href=libraryAttachments[file.id];
      assert.ok(href?.startsWith('/game-notes/note-attachments/'),file.name);
      assert.equal(fs.statSync(new URL('../public/'+href.slice('/game-notes/'.length),import.meta.url)).size,file.size);
      assert.ok(noteAttachments(record).some(link=>link.href===href&&link.download===file.name));
    }
  }
  assert.deepEqual(Object.keys(libraryAttachments).sort(),ids.sort());
});
