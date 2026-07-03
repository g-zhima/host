import { Box, Text, useInput } from 'ink'
import TextInput from 'ink-text-input'
import { Group } from '../types.js'

interface SidebarProps {
  groups: Group[]
  selectedGroupId: string | null
  sidebarFocus: boolean
  creatingGroup: boolean
  createValue: string
  renamingGroup: boolean
  renameValue: string
  onSelect: (id: string) => void
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onStartCreate: () => void
  onConfirmCreate: () => void
  onCancelCreate: () => void
  onCreateValueChange: (val: string) => void
  onStartRename: () => void
  onConfirmRename: () => void
  onCancelRename: () => void
  onRenameValueChange: (val: string) => void
}

export function Sidebar({
  groups,
  selectedGroupId,
  sidebarFocus,
  creatingGroup,
  createValue,
  renamingGroup,
  renameValue,
  onSelect,
  onToggle,
  onDelete,
  onStartCreate,
  onConfirmCreate,
  onCancelCreate,
  onCreateValueChange,
  onStartRename,
  onConfirmRename,
  onCancelRename,
  onRenameValueChange,
}: SidebarProps) {
  const selectedIdx = groups.findIndex(g => g.id === selectedGroupId)

  useInput((input, key) => {
    if (!sidebarFocus) return

    if (creatingGroup || renamingGroup) {
      return
    }

    if (key.upArrow) {
      const idx = selectedIdx > 0 ? selectedIdx - 1 : groups.length - 1
      if (groups[idx]) onSelect(groups[idx].id)
      return
    }
    if (key.downArrow) {
      const idx = selectedIdx < groups.length - 1 ? selectedIdx + 1 : 0
      if (groups[idx]) onSelect(groups[idx].id)
      return
    }

    if (input === ' ') {
      if (selectedGroupId) {
        const group = groups.find(g => g.id === selectedGroupId)
        if (group && group.name === '系统当前') return
        onToggle(selectedGroupId)
      }
      return
    }

    if (input === 'n') {
      onStartCreate()
      return
    }

    if (input === 'd') {
      if (selectedGroupId) {
        const group = groups.find(g => g.id === selectedGroupId)
        if (group && group.name === '系统当前') return
        onDelete(selectedGroupId)
      }
      return
    }

    if (input === 'r') {
      const group = groups.find(g => g.id === selectedGroupId)
      if (group && group.name === '系统当前') return
      onStartRename()
      return
    }
  })

  return (
    <Box flexDirection="column" width={30} borderStyle="round" borderColor={sidebarFocus ? 'cyan' : 'gray'}>
      <Box>
        <Text bold color="cyan"> 分组列表</Text>
        <Text color="gray">  ({groups.length})</Text>
      </Box>
      <Box flexDirection="column" marginY={1}>
        {groups.length === 0 && !creatingGroup && (
          <Text color="gray">  按 n 创建分组</Text>
        )}
        {groups.map((group, idx) => {
          const isSelected = group.id === selectedGroupId
          const isDefault = group.name === '系统当前'
          const indicator = isSelected ? (sidebarFocus ? '❯' : '>') : ' '
          const statusColor = isDefault ? 'gray' : (group.enabled ? 'green' : 'red')
          const statusIcon = isDefault ? '·' : (group.enabled ? '●' : '○')
          const bg = isSelected && sidebarFocus ? 'blue' : undefined

          return (
            <Box key={group.id} height={1}>
              <Text backgroundColor={bg} bold={isSelected}>
                {' '}{indicator} {statusIcon}{' '}
                <Text color={statusColor}>{group.name}</Text>
                {' '}
                <Text color="gray">({isDefault ? group.rawLines.length + '行' : group.entries.length})</Text>
              </Text>
            </Box>
          )
        })}
      </Box>

      {creatingGroup && (
        <Box marginLeft={1} marginBottom={1}>
          <Text>名称: </Text>
          <TextInput
            value={createValue}
            onChange={onCreateValueChange}
            onSubmit={onConfirmCreate}
          />
        </Box>
      )}

      {renamingGroup && (
        <Box marginLeft={1} marginBottom={1}>
          <Text>重命名: </Text>
          <TextInput
            value={renameValue}
            onChange={onRenameValueChange}
            onSubmit={onConfirmRename}
          />
        </Box>
      )}

      <Box marginTop={1} flexDirection="column">
        <Text color="gray">  ↑↓ 导航  Space 开关</Text>
        <Text color="gray">  n 新建  d 删除  r 重命名</Text>
      </Box>
    </Box>
  )
}
