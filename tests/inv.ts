import { spawnSync } from 'child_process';
import { run_test, test } from '../test-harness';

run_test([
  'inv(a)',
  'inv(a)',

  'inv(inv(a))',
  'a',

  'inv(inv(inv(a)))',
  'inv(a)',

  'inv(inv(inv(inv(a))))',
  'a',

  'inv(a·b·c)',
  'inner(inv(c),inner(inv(b),inv(a)))',

  'inv(I)',
  'I',
]);
test('inverse of a one-by-one symbolic matrix', t => {
  const modulePath = require.resolve('../index');
  const result = spawnSync(
    process.execPath,
    [
      '-e',
      `const Algebrite = require(${JSON.stringify(modulePath)}).default; Algebrite.eval('inv_mna = inv([[a]])'); process.stdout.write(Algebrite.run('inv_mna'));`,
    ],
    { timeout: 5000 }
  );

  t.is(result.error?.message, undefined, 'symbolic matrix inversion must finish');
  t.is(result.status, 0);
  t.is(result.stdout.toString(), '[[1/a]]');
});
