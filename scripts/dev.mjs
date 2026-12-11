import {spawn} from 'node:child_process';
import {resolve} from 'node:path';
const processes=[spawn(process.execPath,['server/index.mjs'],{stdio:'inherit'}),spawn(process.execPath,[resolve('node_modules/vite/bin/vite.js')],{stdio:'inherit'})];
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>{for(const p of processes)p.kill(signal);});
for(const p of processes)p.on('exit',code=>{for(const other of processes)if(other!==p)other.kill();process.exitCode=code||0;});
