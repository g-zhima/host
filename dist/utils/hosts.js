import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { getHostsPath, getConfigDir } from './platform.js';
import { join } from 'path';
const GROUP_START_RE = /^#\s*@group:\s*(.+?)\s+enabled=(true|false)\s*$/;
const GROUP_END_RE = /^#\s*@endgroup\s*$/;
const ENTRY_RE = /^#?\s*((?:\d{1,3}\.){3}\d{1,3}|[0-9a-fA-F:]+)\s+(\S+)\s*(?:#\s*(.*))?$/;
export let idCounter = 0;
export function genId() {
    return `id_${++idCounter}`;
}
function parseEntry(line) {
    const m = line.match(ENTRY_RE);
    if (!m)
        return null;
    return {
        id: genId(),
        ip: m[1],
        domain: m[2],
        comment: m[3] || '',
    };
}
function makeGroup(name, enabled) {
    return { id: genId(), name, enabled, entries: [], rawLines: [] };
}
export function parseHosts(content) {
    const groups = [];
    const lines = content.split('\n');
    let i = 0;
    let currentGroup = null;
    let defaultGroup = null;
    while (i < lines.length) {
        const line = lines[i];
        const startMatch = line.match(GROUP_START_RE);
        if (startMatch) {
            if (defaultGroup) {
                groups.push(defaultGroup);
                defaultGroup = null;
            }
            currentGroup = makeGroup(startMatch[1], startMatch[2] === 'true');
            groups.push(currentGroup);
        }
        else if (GROUP_END_RE.test(line)) {
            currentGroup = null;
        }
        else if (currentGroup) {
            const entry = parseEntry(line);
            if (entry) {
                currentGroup.entries.push(entry);
            }
            else {
                currentGroup.rawLines.push(line);
            }
        }
        else {
            if (!defaultGroup) {
                defaultGroup = makeGroup('系统当前', true);
            }
            defaultGroup.rawLines.push(line);
        }
        i++;
    }
    if (defaultGroup) {
        groups.push(defaultGroup);
    }
    return groups;
}
export function combineDefaultGroups(groups) {
    const result = [];
    let mergedDefault = null;
    for (const g of groups) {
        if (g.name === '系统当前') {
            if (!mergedDefault) {
                mergedDefault = { ...g, rawLines: [...g.rawLines] };
            }
            else {
                mergedDefault.rawLines.push(...g.rawLines);
            }
        }
        else {
            result.push(g);
        }
    }
    if (mergedDefault) {
        result.unshift(mergedDefault);
    }
    if (result.length === 0) {
        result.push(makeGroup('系统当前', true));
    }
    return result;
}
export function serializeGroups(groups) {
    const lines = [];
    for (const group of groups) {
        if (group.name === '系统当前') {
            for (const raw of group.rawLines) {
                lines.push(raw);
            }
            continue;
        }
        lines.push(`# @group:${group.name} enabled=${group.enabled}`);
        for (const raw of group.rawLines) {
            lines.push(raw);
        }
        for (const entry of group.entries) {
            const prefix = group.enabled ? '' : '# ';
            const comment = entry.comment ? ` # ${entry.comment}` : '';
            lines.push(`${prefix}${entry.ip} ${entry.domain}${comment}`);
        }
        lines.push('# @endgroup');
    }
    return lines.join('\n') + '\n';
}
export function readHostsFile() {
    const path = getHostsPath();
    if (!existsSync(path)) {
        throw new Error(`Hosts file not found: ${path}`);
    }
    return readFileSync(path, 'utf-8');
}
export function writeHostsFile(content) {
    const path = getHostsPath();
    writeFileSync(path, content, 'utf-8');
}
export function readGroups() {
    try {
        const content = readHostsFile();
        const raw = parseHosts(content);
        return combineDefaultGroups(raw);
    }
    catch {
        return [makeGroup('系统当前', true)];
    }
}
export function saveGroups(groups) {
    const normalized = combineDefaultGroups(groups);
    const content = serializeGroups(normalized);
    writeHostsFile(content);
}
export function readBackup() {
    const configDir = getConfigDir();
    const backupPath = join(configDir, 'groups-backup.json');
    if (!existsSync(backupPath))
        return null;
    try {
        const data = readFileSync(backupPath, 'utf-8');
        return JSON.parse(data);
    }
    catch {
        return null;
    }
}
export function writeBackup(groups) {
    const configDir = getConfigDir();
    if (!existsSync(configDir)) {
        mkdirSync(configDir, { recursive: true });
    }
    const backupPath = join(configDir, 'groups-backup.json');
    writeFileSync(backupPath, JSON.stringify(groups, null, 2), 'utf-8');
}
//# sourceMappingURL=hosts.js.map