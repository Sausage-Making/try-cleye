import { cli, command } from 'cleye'

const argv = cli({
  name: 'npm',

  version: '1.2.3',

  commands: [
    command({
      // Command name
      name: 'install',

      parameters: ['<package name>'],

      flags: {
        noSave: Boolean,
        saveDev: Boolean
      }
    })
  ],
  flags: {
    adam: Boolean,
    eve: Boolean
  }

})
