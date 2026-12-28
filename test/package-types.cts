import wiki, { wikiSummary } from 'wikipedia';
import commonjs = require('wikipedia');

const summary: Promise<wikiSummary> = wiki.summary('TypeScript');
commonjs.default.search('TypeScript');

// @ts-expect-error The package declarations must enforce the search argument type.
wiki.search(123);
