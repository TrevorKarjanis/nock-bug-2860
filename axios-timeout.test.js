/**
 * Test whether a request times out successfully using Axios with Nock.
 * 
 * See https://github.com/nock/nock/issues/2860.
 * 
 * Run `node axios-timeout.test.js` in the Terminal.
 */

import axios from 'axios';
import nock from 'nock';

// The following is not necessary but left for convenience.
// axios.defaults.adapter = 'http';

const axiosInstance = axios.create({ baseURL: 'http://test' });

async function main() {
    nock('http://test')
      .get('/')
      .delay(1000)
      .reply(200);

    const response = await axiosInstance.request({
      url: '/',
      timeout: 500,
      method: 'GET',
      maxRedirects: 0
    });

    console.log(`${response.status}`)
}

main();