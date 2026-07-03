#!/usr/bin/env node
import { render } from 'ink'
import App from './app.js'

process.stdout.write('\x1b[?1049h')

const instance = render(<App />)

instance.waitUntilExit().then(() => {
  process.stdout.write('\x1b[?1049l')
  process.exit(0)
})
