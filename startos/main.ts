import { configYaml, isAllowlist } from './fileModels/config.yml'
import { i18n } from './i18n'
import { sdk } from './sdk'
import { uiPort } from './utils'

const APP_DIR = '/app'
const DATA_MOUNT = `${APP_DIR}/data`
const CONFIG_MOUNT = `${APP_DIR}/config.yml`

export const main = sdk.setupMain(async ({ effects }) => {
  console.info(i18n('Starting Blossom Server!'))

  await configYaml
    .read(({ storage: { rules, ...storage }, ...config }) => ({
      ...config,
      storage,
      allowlist: rules.find(isAllowlist),
    }))
    .const(effects)

  const mounts = sdk.Mounts.of()
    .mountVolume({
      volume: sdk.volumes.main,
      subpath: 'data',
      mountpoint: DATA_MOUNT,
      readonly: false,
    })
    .mountVolume({
      volume: sdk.volumes.main,
      subpath: 'config.yml',
      mountpoint: CONFIG_MOUNT,
      readonly: false,
      type: 'file',
    })

  const sub = sdk.SubContainer.of(
    effects,
    { imageId: 'blossom-server' },
    mounts,
    'blossom-sub',
  )

  return sdk.Daemons.of(effects)
    .addOneshot('chown', {
      subcontainer: sub,
      exec: {
        command: ['chown', '-R', 'deno:deno', DATA_MOUNT],
      },
      requires: [],
    })
    .addDaemon('primary', {
      subcontainer: sub,
      exec: {
        command: sdk.useEntrypoint([CONFIG_MOUNT]),
      },
      ready: {
        display: i18n('Blossom Server'),
        fn: () =>
          sdk.healthCheck.checkPortListening(effects, uiPort, {
            successMessage: i18n('Blossom Server is ready'),
            errorMessage: i18n('Blossom Server is not ready'),
          }),
      },
      requires: ['chown'],
    })
})
