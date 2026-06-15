import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'xj4ovmtr',
    dataset: 'production'
  },
  /** Studio is deployed to https://wlanhage.sanity.studio */
  studioHost: 'wlanhage',
  /**
   * Enable auto-updates for studios.
   * Learn more at https://www.sanity.io/docs/cli#auto-updates
   */
  autoUpdates: true,
})
