import { configYaml } from '../fileModels/config.yml'
import { sdk } from '../sdk'

export const seedFiles = sdk.setupOnInit(async (effects) => {
  // throws on a config.yml that won't parse, so merge never rebuilds it from defaults
  await configYaml.read().once()
  await configYaml.merge(effects, {
    network: { trustedProxies: [await sdk.getOsIp(effects)] },
  })
})
