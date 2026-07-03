import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Box, Text, useInput, useApp } from 'ink';
import { useState } from 'react';
import { Sidebar } from './components/sidebar.js';
import { Detail } from './components/detail.js';
import { useHostState } from './hooks/use-host-state.js';
export default function App() {
    const { exit } = useApp();
    const { state, selectedGroup, selectGroup, toggleGroup, startCreateGroup, confirmCreateGroup, cancelCreateGroup, deleteGroup, startRenameGroup, confirmRenameGroup, cancelRenameGroup, startBulkInput, updateBulkInput, confirmBulkInput, cancelBulkInput, save, toggleSidebarFocus, setState, } = useHostState();
    const isEditing = state.bulkInput;
    const [refreshVersion, setRefreshVersion] = useState(0);
    useInput((input, key) => {
        if (key.tab && !isEditing) {
            toggleSidebarFocus();
            return;
        }
        if (input === 's' && !isEditing && !state.creatingGroup && !state.renamingGroup) {
            save();
            setRefreshVersion(v => v + 1);
            return;
        }
        if (input === 'q' && !isEditing && !state.creatingGroup && !state.renamingGroup) {
            exit();
        }
    });
    const msgColor = state.messageType === 'error' ? 'red'
        : state.messageType === 'success' ? 'green'
            : 'gray';
    return (_jsxs(Box, { flexDirection: "column", width: "100%", children: [_jsxs(Box, { children: [_jsx(Text, { bold: true, color: "magenta", children: " Host Manager" }), _jsx(Text, { color: "gray", children: "  |  Tab \u5207\u6362\u9762\u677F  s \u4FDD\u5B58  q \u9000\u51FA" })] }), _jsxs(Box, { marginY: 1, children: [_jsx(Sidebar, { groups: state.groups, selectedGroupId: state.selectedGroupId, sidebarFocus: state.sidebarFocus, creatingGroup: state.creatingGroup, createValue: state.createValue, renamingGroup: state.renamingGroup, renameValue: state.renameValue, onSelect: selectGroup, onToggle: toggleGroup, onDelete: deleteGroup, onStartCreate: startCreateGroup, onConfirmCreate: confirmCreateGroup, onCancelCreate: cancelCreateGroup, onCreateValueChange: val => setState(prev => ({ ...prev, createValue: val })), onStartRename: startRenameGroup, onConfirmRename: confirmRenameGroup, onCancelRename: cancelRenameGroup, onRenameValueChange: val => setState(prev => ({ ...prev, renameValue: val })) }), _jsx(Box, { marginLeft: 1, flexGrow: 1, children: _jsx(Detail, { group: selectedGroup, sidebarFocus: state.sidebarFocus, bulkInput: state.bulkInput, bulkInputValue: state.bulkInputValue, refreshVersion: refreshVersion, onUpdateBulkInput: updateBulkInput, onConfirmBulkInput: confirmBulkInput, onCancelBulkInput: cancelBulkInput, onStartBulkInput: startBulkInput }, selectedGroup?.id ?? 'none') })] }), state.message && (_jsx(Box, { children: _jsxs(Text, { color: msgColor, children: ["  ", state.message] }) }))] }));
}
//# sourceMappingURL=app.js.map