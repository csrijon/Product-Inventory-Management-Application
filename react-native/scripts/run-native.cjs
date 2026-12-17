const { spawnSync } = require('node:child_process');
const { readFileSync, existsSync } = require('node:fs');
const { homedir } = require('node:os');
const path = require('node:path');

const [major, minor] = process.versions.node.split('.').map(Number);
const supported =
  (major === 22 && minor >= 13) || (major === 24 && minor >= 3) || major >= 26;
let node = process.execPath;

if (!supported) {
  const version = readFileSync(
    path.join(__dirname, '../.nvmrc'),
    'utf8',
  ).trim();
  const nvm = process.env.NVM_DIR || path.join(homedir(), '.nvm');
  node = path.join(nvm, 'versions', 'node', 'v' + version, 'bin', 'node');
  if (!existsSync(node)) {
    console.error(
      'React Native needs a newer Node version. Run nvm install && nvm use in react-native.',
    );
    process.exit(1);
  }
  console.log('Using Node ' + version + ' for React Native');
}

const cli = path.join(__dirname, '../node_modules/react-native/cli.js');
const result = spawnSync(node, [cli, ...process.argv.slice(2)], {
  stdio: 'inherit',
  env: {
    ...process.env,
    PATH: path.dirname(node) + path.delimiter + process.env.PATH,
  },
});
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
