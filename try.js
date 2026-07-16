import { cli } from 'cleye'

// Parse argv
const argv = cli({
  name: 'greet.js',
  version: '1.2.3',
  // Define parameters
  parameters: [
    '<first name>', // First name is required
    '[last name]' // Last name is optional
  ],

  // Define flags/options
  flags: {
    // Parses `--time` as a string
    time: {
        type: String,
        description: 'Time of day to greet (morning or evening)',
        default: 'morning',
        alias: 't'
    },
    e: {
      type: Boolean
    }
  }
})

const name = [argv._.firstName, argv._.lastName].filter(Boolean).join(' ')

console.log('ZUGGA',argv);

if (argv.flags.time === 'morning') {
  console.log(`Good morning ${name}!`)
} else {
  console.log(`Good evening ${name}!`)
}
