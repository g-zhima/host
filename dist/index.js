#!/usr/bin/env node
import { jsx as _jsx } from "react/jsx-runtime";
import { render } from 'ink';
import App from './app.js';
process.stdout.write('\x1b[?1049h');
const instance = render(_jsx(App, {}));
instance.waitUntilExit().then(() => {
    process.stdout.write('\x1b[?1049l');
    process.exit(0);
});
//# sourceMappingURL=index.js.map