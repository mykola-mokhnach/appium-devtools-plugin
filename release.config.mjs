import releaseConfig from '@appium/semantic-release-config';

// Only set when the pipeline explicitly opts into a beta run (BETA_BRANCH_NAME comes from the
// publish workflow's dist_tag input); the branch is then released as a `beta` prerelease.
const betaBranch = process.env.BETA_BRANCH_NAME || undefined;

// Publishing happens in a separate CI step against a staged, bundled package (see
// appium/appium-workflows's publish-npm-bundle action), so semantic-release only bumps the version.
const config = releaseConfig({branches: ['main'], betaBranch});
config.plugins = config.plugins.map((plugin) =>
  plugin === '@semantic-release/npm' ? ['@semantic-release/npm', {npmPublish: false}] : plugin,
);

export default config;
