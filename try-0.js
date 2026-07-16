// @ts-check

import { cli } from 'cleye';
import * as process from 'node:process';

const options=
  {
    name: 'test',
    version: 'rumba bumba',
    flags: {
      reverse: {
        type: Boolean,
        alias: 'R'
      },
      r: {
        type: Boolean
      },
      sort: {
        type: Boolean,
        alias: 'S'
      },
      E: {
        type: Boolean
      },
      e: {
        type: Boolean
      }
    }
  }

let key='';

key='ZUGGA';
cli(options,(parsed)=>console.log(key,parsed),['','','-re','zugga']);

key='AUGGA';
cli(options,(parsed)=>console.log(key,parsed),['','','-reRS']);

key='BUGGA';
cli(options,(parsed)=>console.log(key,parsed),['','','-er']);

key='CUGGA';
cli(options,(parsed)=>console.log(key,parsed),['','','-e','-r']);

key='DUGGA';
cli(options,(parsed)=>console.log(key,parsed),['','','-f','-r']);

key='EUGGA';
cli(options,(parsed)=>console.log(key,parsed),['','','--reverse','--sort','bu']);

key='FUGGA';
cli(options,(parsed)=>console.log(key,parsed),['','','--reverse','-e']);

key='GUGGA';
cli(options,(parsed)=>console.log(key,parsed),['','','--sort','-e']);

key='ZUGGA';
cli(options,(parsed)=>console.log(key,parsed),process.argv);
