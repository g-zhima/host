import { Box, Text, useInput } from 'ink'
import { useState, useEffect } from 'react'
import { Group } from '../types.js'
import { readHostsFile } from '../utils/hosts.js'

interface DetailProps {
  group: Group | null
  sidebarFocus: boolean
  bulkInput: boolean
  bulkInputValue: string
  refreshVersion: number
  onUpdateBulkInput: (value: string) => void
  onConfirmBulkInput: () => void
  onCancelBulkInput: () => void
  onStartBulkInput: () => void
}

export function Detail({
  group,
  sidebarFocus,
  bulkInput,
  bulkInputValue,
  refreshVersion,
  onUpdateBulkInput,
  onConfirmBulkInput,
  onCancelBulkInput,
  onStartBulkInput,
}: DetailProps) {
  const focus = !sidebarFocus
  const isDefault = group?.name === '系统当前'
  const [rawContent, setRawContent] = useState('')

  useEffect(() => {
    if (isDefault) {
      try {
        setRawContent(readHostsFile())
      } catch {
        setRawContent('')
      }
    } else {
      setRawContent('')
    }
  }, [isDefault, refreshVersion])

  useInput((input, key) => {
    if (sidebarFocus) return
    if (!group) return

    if (bulkInput) {
      if (key.escape) {
        onCancelBulkInput()
        return
      }
      if (key.tab) {
        onConfirmBulkInput()
        return
      }
      if (key.return) {
        onUpdateBulkInput(bulkInputValue + '\n')
        return
      }
      if (key.backspace || key.delete) {
        onUpdateBulkInput(bulkInputValue.slice(0, -1))
        return
      }
      if (input) {
        onUpdateBulkInput(bulkInputValue + input)
      }
      return
    }

    if (input === 'e') {
      if (isDefault) return
      onStartBulkInput()
      return
    }
  })

  if (!group) {
    return (
      <Box flexDirection="column" flexGrow={1} borderStyle="round" borderColor="gray">
        <Text color="gray">  请选择一个分组</Text>
      </Box>
    )
  }

  return (
    <Box flexDirection="column" flexGrow={1} borderStyle="round" borderColor={focus ? 'cyan' : 'gray'}>
      <Box>
        <Text bold color="yellow"> {group.name}</Text>
        <Text color="gray">  ({isDefault ? rawContent.split('\n').length + ' 行' : group.entries.length + ' 条记录'})</Text>
        {!isDefault && (
          <Text color={group.enabled ? 'green' : 'red'}>
            {' '}[{group.enabled ? '已启用' : '已禁用'}]
          </Text>
        )}
      </Box>

      {bulkInput ? (
        <Box flexDirection="column" marginY={1}>
          <Text color="cyan">  输入 hosts 条目（每行一条，IP 域名 可选#注释）:</Text>
          <Box marginLeft={1} marginTop={1}>
            <Text>{bulkInputValue}<Text inverse> </Text></Text>
          </Box>
          <Box marginTop={1} flexDirection="column">
            <Text color="gray">  Enter 换行  Tab 确认  Esc 取消</Text>
          </Box>
        </Box>
      ) : isDefault ? (
        <Box flexDirection="column" marginY={1}>
          {(() => {
            const lines = rawContent.split('\n')
            if (lines.length === 1 && lines[0] === '') {
              return <Text color="gray">  (空)</Text>
            }
            return lines.map((line, i) => {
              const trimmed = line.trim()
              let lineColor = 'white'
              if (trimmed.startsWith('#') || trimmed === '') {
                lineColor = 'gray'
              }
              const lineNum = (i + 1).toString().padStart(4, ' ')
              return (
                <Box key={i} height={1}>
                  <Text color="gray">{lineNum}: </Text>
                  <Text color={lineColor}>{line}</Text>
                </Box>
              )
            })
          })()}
          <Box marginTop={1} flexDirection="column">
            <Text color="gray">  系统当前 hosts 文件内容</Text>
          </Box>
        </Box>
      ) : (
        <>
          <Box flexDirection="column" marginY={1}>
            {group.entries.length === 0 && (
              <Text color="gray">  按 e 编辑条目</Text>
            )}
            {group.entries.map((entry, idx) => (
              <Box key={entry.id} height={1}>
                <Text color="cyan">  {idx + 1}. </Text>
                <Text color="white">{entry.ip}</Text>
                <Text> </Text>
                <Text color="white">{entry.domain}</Text>
                {entry.comment && <Text color="gray">  #{entry.comment}</Text>}
              </Box>
            ))}
          </Box>

          <Box marginTop={1} flexDirection="column">
            <Text color="gray">  e 编辑</Text>
          </Box>
        </>
      )}
    </Box>
  )
}
