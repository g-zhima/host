import { homedir } from 'os';
import { join } from 'path';
export function getHostsPath() {
    if (process.platform === 'win32') {
        return 'C:\\Windows\\System32\\drivers\\etc\\hosts';
    }
    return '/etc/hosts';
}
export function getConfigDir() {
    return join(homedir(), '.config', 'host-manager');
}
export function isElevated() {
    if (process.platform === 'win32') {
        // On Windows, check if running as administrator
        try {
            const { execSync } = require('child_process');
            execSync('net session', { stdio: 'ignore' });
            return true;
        }
        catch {
            return false;
        }
    }
    // On Linux/Mac, check if running as root
    return process.getuid?.() === 0;
}
//# sourceMappingURL=platform.js.map