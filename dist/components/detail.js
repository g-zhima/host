import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Box, Text, useInput } from 'ink';
import { useState, useEffect } from 'react';
import { readHostsFile } from '../utils/hosts.js';
export function Detail({ group, sidebarFocus, bulkInput, bulkInputValue, refreshVersion, onUpdateBulkInput, onConfirmBulkInput, onCancelBulkInput, onStartBulkInput, }) {
    const focus = !sidebarFocus;
    const isDefault = group?.name === '系统当前';
    const [rawContent, setRawContent] = useState('');
    useEffect(() => {
        if (isDefault) {
            try {
                setRawContent(readHostsFile());
            }
            catch {
                setRawContent('');
            }
        }
        else {
            setRawContent('');
        }
    }, [isDefault, refreshVersion]);
    useInput((input, key) => {
        if (sidebarFocus)
            return;
        if (!group)
            return;
        if (bulkInput) {
            if (key.escape) {
                onCancelBulkInput();
                return;
            }
            if (key.tab) {
                onConfirmBulkInput();
                return;
            }
            if (key.return) {
                onUpdateBulkInput(bulkInputValue + '\n');
                return;
            }
            if (key.backspace || key.delete) {
                onUpdateBulkInput(bulkInputValue.slice(0, -1));
                return;
            }
            if (input) {
                onUpdateBulkInput(bulkInputValue + input);
            }
            return;
        }
        if (input === 'e') {
            if (isDefault)
                return;
            onStartBulkInput();
            return;
        }
    });
    if (!group) {
        return (_jsx(Box, { flexDirection: "column", flexGrow: 1, borderStyle: "round", borderColor: "gray", children: _jsx(Text, { color: "gray", children: "  \u8BF7\u9009\u62E9\u4E00\u4E2A\u5206\u7EC4" }) }));
    }
    return (_jsxs(Box, { flexDirection: "column", flexGrow: 1, borderStyle: "round", borderColor: focus ? 'cyan' : 'gray', children: [_jsxs(Box, { children: [_jsxs(Text, { bold: true, color: "yellow", children: [" ", group.name] }), _jsxs(Text, { color: "gray", children: ["  (", isDefault ? rawContent.split('\n').length + ' 行' : group.entries.length + ' 条记录', ")"] }), !isDefault && (_jsxs(Text, { color: group.enabled ? 'green' : 'red', children: [' ', "[", group.enabled ? '已启用' : '已禁用', "]"] }))] }), bulkInput ? (_jsxs(Box, { flexDirection: "column", marginY: 1, children: [_jsx(Text, { color: "cyan", children: "  \u8F93\u5165 hosts \u6761\u76EE\uFF08\u6BCF\u884C\u4E00\u6761\uFF0CIP \u57DF\u540D \u53EF\u9009#\u6CE8\u91CA\uFF09:" }), _jsx(Box, { marginLeft: 1, marginTop: 1, children: _jsxs(Text, { children: [bulkInputValue, _jsx(Text, { inverse: true, children: " " })] }) }), _jsx(Box, { marginTop: 1, flexDirection: "column", children: _jsx(Text, { color: "gray", children: "  Enter \u6362\u884C  Tab \u786E\u8BA4  Esc \u53D6\u6D88" }) })] })) : isDefault ? (_jsxs(Box, { flexDirection: "column", marginY: 1, children: [(() => {
                        const lines = rawContent.split('\n');
                        if (lines.length === 1 && lines[0] === '') {
                            return _jsx(Text, { color: "gray", children: "  (\u7A7A)" });
                        }
                        return lines.map((line, i) => {
                            const trimmed = line.trim();
                            let lineColor = 'white';
                            if (trimmed.startsWith('#') || trimmed === '') {
                                lineColor = 'gray';
                            }
                            const lineNum = (i + 1).toString().padStart(4, ' ');
                            return (_jsxs(Box, { height: 1, children: [_jsxs(Text, { color: "gray", children: [lineNum, ": "] }), _jsx(Text, { color: lineColor, children: line })] }, i));
                        });
                    })(), _jsx(Box, { marginTop: 1, flexDirection: "column", children: _jsx(Text, { color: "gray", children: "  \u7CFB\u7EDF\u5F53\u524D hosts \u6587\u4EF6\u5185\u5BB9" }) })] })) : (_jsxs(_Fragment, { children: [_jsxs(Box, { flexDirection: "column", marginY: 1, children: [group.entries.length === 0 && (_jsx(Text, { color: "gray", children: "  \u6309 e \u7F16\u8F91\u6761\u76EE" })), group.entries.map((entry, idx) => (_jsxs(Box, { height: 1, children: [_jsxs(Text, { color: "cyan", children: ["  ", idx + 1, ". "] }), _jsx(Text, { color: "white", children: entry.ip }), _jsx(Text, { children: " " }), _jsx(Text, { color: "white", children: entry.domain }), entry.comment && _jsxs(Text, { color: "gray", children: ["  #", entry.comment] })] }, entry.id)))] }), _jsx(Box, { marginTop: 1, flexDirection: "column", children: _jsx(Text, { color: "gray", children: "  e \u7F16\u8F91" }) })] }))] }));
}
//# sourceMappingURL=detail.js.map