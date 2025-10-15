/**
 * Test that requests time out successfully using the native APIs without Nock. There is a test for `http.request` with
 * the timeout option and another for `ClientRequest.setTimeout`.
 * 
 * Run `node native-timeout.test.js`.
 * 
 * See https://github.com/nock/nock/issues/2860.
 */

import express from 'express';
import http from 'http';

main();

async function main() {
    let listener;

    try {
        const application = express();
        const delay = 1000;
        application.get('/', (req, res, next) => {
            console.log('Request received, delaying response 5 seconds');
            setTimeout(() => res.status(200).end(), delay);
        });

        const url = 'http://localhost:81';
        await (new Promise(resolve => {
            listener = application.listen(81, () => {
                console.log(`HTTP server listening at ${url}`);
                resolve();
            });
        }));

        let failures = 0;
        let success = await request(url, delay, true);
        if (!success) failures += 1;

        success = await request(url, delay, false);
        if (!success) failures += 1;

        if (failures) console.log(`\n${failures} tests failed`);
        else console.log('\nAll tests passed');
    } finally {
        listener?.close();
    }
}

async function request(url, delay, option = true) {
    return new Promise(resolve => {
        const ms = delay / 2;
        const timeout = option ? ms : undefined;
        const request = http.request(url, { timeout }, response => {
            console.log(`Response received with status code ${response.statusCode}`);
            console.log('Request failed to timeout');
        });

        if (timeout) {
            console.log('Testing timeout set with http.request option');
        } else {
            console.log('\nTesting timeout with ClientRequest.setTimeout');
            request.setTimeout(ms);
        }

        let succeeded = false;
        request.on('close', () => resolve(succeeded));
        request.on('error', e => console.error(e.message));
        request.on('timeout', () => {
            succeeded = true;
            request.destroy(new Error('Request timed out successfully'));
        });

        console.log(`Sending request to ${url}`);
        request.end();
    });
}