import {defineConfig} from 'vite';import react from '@vitejs/plugin-react';import {viteSingleFile} from 'vite-plugin-singlefile'
import fs from 'node:fs'
const f='public/background-music.mp3',has=fs.existsSync(f)
if(!has)console.warn('WARNING: '+f+' is missing; the site will be silent.')
export default defineConfig({publicDir:'public',define:{__SONG__:JSON.stringify(has?'data:audio/mpeg;base64,'+fs.readFileSync(f,'base64'):'background-music.mp3')},plugins:[react(),viteSingleFile()],build:{copyPublicDir:false}})
