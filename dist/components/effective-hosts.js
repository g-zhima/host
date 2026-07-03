import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Box, Text, useInput } from 'ink';
import { useState, useEffect } from 'react';
import { readHostsFile } from '../utils/hosts.js';
import { getHostsPath } from '../utils/platform.js';
export function EffectiveHosts({ refreshTrigger, isEditing }) {
    const [content, setContent] = useState('');
    const [error, setError] = useState('');
    const [showAll, setShowAll] = useState(false);
    const loadContent = () => {
        try {
            const raw = readHostsFile();
            setContent(raw);
            setError('');
        }
        catch (e) {
            setContent('');
            setError(e.message || '读取失败');
        }
    };
    useEffect(() => {
        loadContent();
    }, [refreshTrigger]);
    useInput((input, key) => {
        if (isEditing)
            return;
        if (key.return && !showAll) {
            setShowAll(true);
            return;
        }
        if (key.escape && showAll) {
            setShowAll(false);
            return;
        }
    });
    const lines = content ? content.split('\n') : [];
    const maxDisplay = 8;
    const displayLines = showAll ? lines : lines.slice(0, maxDisplay);
    const hasMore = lines.length > maxDisplay && !showAll;
    const hostsPath = getHostsPath();
    return (_jsxs(Box, { flexDirection: "column", borderStyle: "round", borderColor: "blue", marginBottom: 1, children: [_jsxs(Box, { children: [_jsx(Text, { bold: true, color: "blue", children: " \u7CFB\u7EDF\u751F\u6548 hosts \u6587\u4EF6: " }), _jsx(Text, { color: "cyan", children: hostsPath }), lines.length > 0 && (_jsxs(Text, { color: "gray", children: ["  (", lines.length, " \u884C)"] }))] }), error && (_jsx(Box, { marginTop: 1, children: _jsxs(Text, { color: "red", children: ["  ", error] }) })), !error && lines.length === 0 && (_jsx(Box, { marginTop: 1, children: _jsx(Text, { color: "gray", children: "  (\u7A7A\u6587\u4EF6)" }) })), !error && displayLines.map((line, i) => {
                const trimmed = line.trim();
                let lineColor = 'white';
                if (trimmed.startsWith('#')) {
                    lineColor = 'gray';
                }
                else if (trimmed === '') {
                    lineColor = 'gray';
                }
                const lineNum = (i + 1).toString().padStart(4, ' ');
                return (_jsxs(Box, { height: 1, children: [_jsxs(Text, { color: "gray", children: [lineNum, ": "] }), _jsx(Text, { color: lineColor, children: line })] }, i));
            }), hasMore && (_jsxs(Box, { children: [_jsxs(Text, { color: "gray", children: ["  ... \u8FD8\u6709 ", lines.length - maxDisplay, " \u884C (\u5C55\u5F00\u8BF7\u6309 "] }), _jsx(Text, { color: "cyan", children: "Enter" }), _jsx(Text, { color: "gray", children: ")" })] })), showAll && lines.length > maxDisplay && (_jsxs(Box, { children: [_jsx(Text, { color: "gray", children: "  (\u6536\u8D77\u8BF7\u6309 " }), _jsx(Text, { color: "cyan", children: "Esc" }), _jsx(Text, { color: "gray", children: ")" })] }))] }));
}
//# sourceMappingURL=effective-hosts.js.map