import { useState, useCallback } from 'react';
import { readGroups, saveGroups, writeBackup, readBackup, genId, combineDefaultGroups } from '../utils/hosts.js';
const ENTRY_LINE_RE = /^\s*((?:\d{1,3}\.){3}\d{1,3}|[0-9a-fA-F:]+)\s+(\S+)\s*(?:#\s*(.*))?\s*$/;
function parseBulkText(text) {
    const results = [];
    for (const line of text.split('\n')) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#'))
            continue;
        const m = trimmed.match(ENTRY_LINE_RE);
        if (m) {
            results.push({ ip: m[1], domain: m[2], comment: m[3] || '' });
        }
    }
    return results;
}
function createInitialState() {
    let groups = readGroups();
    if (groups.length === 0) {
        const backup = readBackup();
        if (backup) {
            groups = combineDefaultGroups(backup);
        }
    }
    return {
        groups,
        selectedGroupId: groups.length > 0 ? groups[0].id : null,
        sidebarFocus: true,
        message: groups.length > 0 ? `已加载 ${groups.length} 个分组` : '未找到分组，按 n 创建',
        messageType: 'info',
        creatingGroup: false,
        renamingGroup: false,
        renameValue: '',
        createValue: '',
        bulkInput: false,
        bulkInputValue: '',
    };
}
export function useHostState() {
    const [state, setState] = useState(createInitialState);
    const selectedGroup = state.groups.find(g => g.id === state.selectedGroupId) || null;
    const setMessage = useCallback((msg, type = 'info') => {
        setState(prev => ({ ...prev, message: msg, messageType: type }));
    }, []);
    const selectGroup = useCallback((id) => {
        setState(prev => ({
            ...prev,
            selectedGroupId: id,
            message: '',
            messageType: 'info',
        }));
    }, []);
    const toggleGroup = useCallback((id) => {
        setState(prev => {
            const found = prev.groups.find(g => g.id === id);
            if (!found || found.name === '系统当前')
                return prev;
            const groups = prev.groups.map(g => g.id === id ? { ...g, enabled: !g.enabled } : g);
            const group = groups.find(g => g.id === id);
            return {
                ...prev,
                groups,
                message: `分组 "${group?.name}" 已${group?.enabled ? '启用' : '禁用'}`,
                messageType: 'success',
            };
        });
    }, []);
    const startCreateGroup = useCallback(() => {
        setState(prev => ({ ...prev, creatingGroup: true, createValue: '' }));
    }, []);
    const confirmCreateGroup = useCallback(() => {
        setState(prev => {
            const name = prev.createValue.trim();
            if (!name) {
                return { ...prev, creatingGroup: false, message: '分组名不能为空', messageType: 'error' };
            }
            if (prev.groups.some(g => g.name === name)) {
                return { ...prev, message: `分组 "${name}" 已存在`, messageType: 'error' };
            }
            const newGroup = {
                id: genId(),
                name,
                enabled: true,
                entries: [],
                rawLines: [],
            };
            return {
                ...prev,
                groups: [...prev.groups, newGroup],
                selectedGroupId: newGroup.id,
                creatingGroup: false,
                createValue: '',
                message: `分组 "${name}" 已创建`,
                messageType: 'success',
            };
        });
    }, []);
    const cancelCreateGroup = useCallback(() => {
        setState(prev => ({ ...prev, creatingGroup: false, createValue: '' }));
    }, []);
    const deleteGroup = useCallback((id) => {
        setState(prev => {
            const group = prev.groups.find(g => g.id === id);
            if (group && group.name === '系统当前')
                return prev;
            const groups = prev.groups.filter(g => g.id !== id);
            let selectedGroupId = prev.selectedGroupId;
            if (selectedGroupId === id) {
                selectedGroupId = groups.length > 0 ? groups[0].id : null;
            }
            return {
                ...prev,
                groups,
                selectedGroupId,
                message: `分组 "${group?.name}" 已删除`,
                messageType: 'success',
            };
        });
    }, []);
    const startRenameGroup = useCallback(() => {
        setState(prev => {
            const group = prev.groups.find(g => g.id === prev.selectedGroupId);
            if (!group || group.name === '系统当前')
                return prev;
            return { ...prev, renamingGroup: true, renameValue: group.name };
        });
    }, []);
    const confirmRenameGroup = useCallback(() => {
        setState(prev => {
            const name = prev.renameValue.trim();
            if (!name) {
                return { ...prev, renamingGroup: false, message: '分组名不能为空', messageType: 'error' };
            }
            if (prev.groups.some(g => g.name === name && g.id !== prev.selectedGroupId)) {
                return { ...prev, message: `分组 "${name}" 已存在`, messageType: 'error' };
            }
            const groups = prev.groups.map(g => g.id === prev.selectedGroupId ? { ...g, name } : g);
            return {
                ...prev,
                groups,
                renamingGroup: false,
                renameValue: '',
                message: `已重命名为 "${name}"`,
                messageType: 'success',
            };
        });
    }, []);
    const cancelRenameGroup = useCallback(() => {
        setState(prev => ({ ...prev, renamingGroup: false, renameValue: '' }));
    }, []);
    const startBulkInput = useCallback(() => {
        setState(prev => {
            const group = prev.groups.find(g => g.id === prev.selectedGroupId);
            if (!group || group.name === '系统当前')
                return prev;
            const existing = group.entries.map(e => `${e.ip} ${e.domain}${e.comment ? ` # ${e.comment}` : ''}`).join('\n');
            return { ...prev, bulkInput: true, bulkInputValue: existing };
        });
    }, []);
    const updateBulkInput = useCallback((value) => {
        setState(prev => ({ ...prev, bulkInputValue: value }));
    }, []);
    const confirmBulkInput = useCallback(() => {
        setState(prev => {
            const parsed = parseBulkText(prev.bulkInputValue);
            const entries = parsed.map(p => ({
                id: genId(),
                ip: p.ip,
                domain: p.domain,
                comment: p.comment,
            }));
            const groups = prev.groups.map(g => g.id === prev.selectedGroupId ? { ...g, entries } : g);
            return {
                ...prev,
                groups,
                bulkInput: false,
                bulkInputValue: '',
                message: `已更新 ${entries.length} 条记录`,
                messageType: 'success',
            };
        });
    }, []);
    const cancelBulkInput = useCallback(() => {
        setState(prev => ({ ...prev, bulkInput: false, bulkInputValue: '' }));
    }, []);
    const save = useCallback(() => {
        try {
            saveGroups(state.groups);
            writeBackup(state.groups);
            setMessage('已保存到 hosts 文件', 'success');
        }
        catch (err) {
            setMessage(`保存失败: ${err.message}`, 'error');
        }
    }, [state.groups, setMessage]);
    const toggleSidebarFocus = useCallback(() => {
        setState(prev => ({ ...prev, sidebarFocus: !prev.sidebarFocus }));
    }, []);
    return {
        state,
        selectedGroup,
        selectGroup,
        toggleGroup,
        startCreateGroup,
        confirmCreateGroup,
        cancelCreateGroup,
        deleteGroup,
        startRenameGroup,
        confirmRenameGroup,
        cancelRenameGroup,
        startBulkInput,
        updateBulkInput,
        confirmBulkInput,
        cancelBulkInput,
        save,
        toggleSidebarFocus,
        setState,
    };
}
//# sourceMappingURL=use-host-state.js.map