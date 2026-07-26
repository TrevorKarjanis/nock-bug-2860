/**
 * Test whether requests time out successfully using the native APIs with Nock. There is a test for `http.request` with the
 * timeout option and another for `ClientRequest.setTimeout`.
 * 
 * See https://github.com/nock/nock/issues/2860.
 * 
 * Run `node nock-native-timeout.test.js`.
 */

import http from 'http';
import nock from 'nock';

main();

async function main() {
    let listener;

    try {
        let failures = 0;
        let success = await request(200, true);
        if (!success) failures += 1;

        success = await request(200, false);
        if (!success) failures += 1;

        success = await request(205, false);
        if (!success) failures += 1;

        success = await request(204, false);
        if (!success) failures += 1;

        if (failures) console.log(`\n${failures} tests failed`);
        else console.log('\nAll tests passed');
    } finally {
        listener?.close();
    }
}

async function request(status, option = true) {
    const delay = 1000;
    const url = 'http://localhost:81';
    nock(url).get('/').delay(delay).reply(status);

    return new Promise(resolve => {
        const ms = delay / 2;
        const timeout = option ? ms : undefined;
        const request = http.request(url, { timeout }, response => {
            console.log(`Response received with status code ${response.statusCode}`);
            console.log('Request failed to timeout');
        });

        if (option) {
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

        console.log(`Sending request to ${url} and replying ${status}`);
        request.end();
    });
}