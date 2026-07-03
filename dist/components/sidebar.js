import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Box, Text, useInput } from 'ink';
import TextInput from 'ink-text-input';
export function Sidebar({ groups, selectedGroupId, sidebarFocus, creatingGroup, createValue, renamingGroup, renameValue, onSelect, onToggle, onDelete, onStartCreate, onConfirmCreate, onCancelCreate, onCreateValueChange, onStartRename, onConfirmRename, onCancelRename, onRenameValueChange, }) {
    const selectedIdx = groups.findIndex(g => g.id === selectedGroupId);
    useInput((input, key) => {
        if (!sidebarFocus)
            return;
        if (creatingGroup || renamingGroup) {
            return;
        }
        if (key.upArrow) {
            const idx = selectedIdx > 0 ? selectedIdx - 1 : groups.length - 1;
            if (groups[idx])
                onSelect(groups[idx].id);
            return;
        }
        if (key.downArrow) {
            const idx = selectedIdx < groups.length - 1 ? selectedIdx + 1 : 0;
            if (groups[idx])
                onSelect(groups[idx].id);
            return;
        }
        if (input === ' ') {
            if (selectedGroupId) {
                const group = groups.find(g => g.id === selectedGroupId);
                if (group && group.name === '系统当前')
                    return;
                onToggle(selectedGroupId);
            }
            return;
        }
        if (input === 'n') {
            onStartCreate();
            return;
        }
        if (input === 'd') {
            if (selectedGroupId) {
                const group = groups.find(g => g.id === selectedGroupId);
                if (group && group.name === '系统当前')
                    return;
                onDelete(selectedGroupId);
            }
            return;
        }
        if (input === 'r') {
            const group = groups.find(g => g.id === selectedGroupId);
            if (group && group.name === '系统当前')
                return;
            onStartRename();
            return;
        }
    });
    return (_jsxs(Box, { flexDirection: "column", width: 30, borderStyle: "round", borderColor: sidebarFocus ? 'cyan' : 'gray', children: [_jsxs(Box, { children: [_jsx(Text, { bold: true, color: "cyan", children: " \u5206\u7EC4\u5217\u8868" }), _jsxs(Text, { color: "gray", children: ["  (", groups.length, ")"] })] }), _jsxs(Box, { flexDirection: "column", marginY: 1, children: [groups.length === 0 && !creatingGroup && (_jsx(Text, { color: "gray", children: "  \u6309 n \u521B\u5EFA\u5206\u7EC4" })), groups.map((group, idx) => {
                        const isSelected = group.id === selectedGroupId;
                        const isDefault = group.name === '系统当前';
                        const indicator = isSelected ? (sidebarFocus ? '❯' : '>') : ' ';
                        const statusColor = isDefault ? 'gray' : (group.enabled ? 'green' : 'red');
                        const statusIcon = isDefault ? '·' : (group.enabled ? '●' : '○');
                        const bg = isSelected && sidebarFocus ? 'blue' : undefined;
                        return (_jsx(Box, { height: 1, children: _jsxs(Text, { backgroundColor: bg, bold: isSelected, children: [' ', indicator, " ", statusIcon, ' ', _jsx(Text, { color: statusColor, children: group.name }), ' ', _jsxs(Text, { color: "gray", children: ["(", isDefault ? group.rawLines.length + '行' : group.entries.length, ")"] })] }) }, group.id));
                    })] }), creatingGroup && (_jsxs(Box, { marginLeft: 1, marginBottom: 1, children: [_jsx(Text, { children: "\u540D\u79F0: " }), _jsx(TextInput, { value: createValue, onChange: onCreateValueChange, onSubmit: onConfirmCreate })] })), renamingGroup && (_jsxs(Box, { marginLeft: 1, marginBottom: 1, children: [_jsx(Text, { children: "\u91CD\u547D\u540D: " }), _jsx(TextInput, { value: renameValue, onChange: onRenameValueChange, onSubmit: onConfirmRename })] })), _jsxs(Box, { marginTop: 1, flexDirection: "column", children: [_jsx(Text, { color: "gray", children: "  \u2191\u2193 \u5BFC\u822A  Space \u5F00\u5173" }), _jsx(Text, { color: "gray", children: "  n \u65B0\u5EFA  d \u5220\u9664  r \u91CD\u547D\u540D" })] })] }));
}
//# sourceMappingURL=sidebar.js.map