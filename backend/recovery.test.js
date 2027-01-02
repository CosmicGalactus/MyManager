import { test } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import connectDB from './src/db/index.js';
import { app } from './src/app.js';

test('initial discovery retries with bounded delay and recovers', async () => {
    const waits = [];
    let attempts = 0;
    await connectDB(async (_, options) => {
        assert.equal(options.dbName, 'Task_Manager');
        if (++attempts < 7) throw Object.assign(new Error(), { code: 'ENOTFOUND' });
    }, async ms => { waits.push(ms); });
    assert.deepEqual(waits, [5000,10000,20000,40000,60000,60000]);
});

test('the process responds during outages and never accepts a write', async t => {
    const server = app.listen(0,'127.0.0.1');
    t.after(() => server.close());
    await once(server, 'listening');
    const host = 'http://127.0.0.1:' + server.address().port;
    assert.equal((await fetch(host+'/health')).status, 200);
    for (const path of ['/ready','/user/authcheck','/task/add']) {
        const response = await fetch(host+'/api/v1'+path, {method: path.endsWith('add')?'POST':'GET'});
        assert.equal(response.status, 503);
        assert.equal(response.headers.get('Retry-After'), '60');
        assert.match((await response.json()).message,/temporarily unavailable/);
    }
});
