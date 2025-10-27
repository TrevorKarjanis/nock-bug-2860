/**
 * Test whether a request times out successfully using Axios with Nock.
 * 
 * See https://github.com/nock/nock/issues/2860.
 * 
 * Run `node axios-timeout.test.js` in the Terminal.
 */

import axios, { AxiosError } from 'axios';
import nock from 'nock';

// The following is not necessary but left for convenience.
// axios.defaults.adapter = 'http';

const axiosInstance = axios.create({ baseURL: 'http://test' });

async function main() {
  try {
    nock('http://test')
      .get('/')
      .delay(1000)
      .reply(200);

    const response = await axiosInstance.request({
      url: '/',
      method: 'GET',
      maxRedirects: 0,
      timeout: 500,
      transitional: { clarifyTimeoutError: true }
    });

    console.log(`Response received with status code ${response.stratus}`);
    fail();
  } catch(e) {
    if (e.code === AxiosError.ETIMEDOUT) {
      console.log('Request timed out successfully');
      console.log('\nAll tests passed');
      return;
    }

    fail(e);
  }
}

main();

function fail(e = null) {
  console.log('Request failed to timeout');
  console.log(`\n1 test failed`);
  if (e) throw e;
}