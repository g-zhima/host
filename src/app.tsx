import { Box, Text, useInput, useApp } from 'ink'
import { useState } from 'react'
import { Sidebar } from './components/sidebar.js'
import { Detail } from './components/detail.js'
import { useHostState } from './hooks/use-host-state.js'

export default function App() {
  const { exit } = useApp()
  const {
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
  } = useHostState()

  const isEditing = state.bulkInput
  const [refreshVersion, setRefreshVersion] = useState(0)

  useInput((input, key) => {
    if (key.tab && !isEditing) {
      toggleSidebarFocus()
      return
    }

    if (input === 's' && !isEditing && !state.creatingGroup && !state.renamingGroup) {
      save()
      setRefreshVersion(v => v + 1)
      return
    }

    if (input === 'q' && !isEditing && !state.creatingGroup && !state.renamingGroup) {
      exit()
    }
  })

  const msgColor = state.messageType === 'error' ? 'red'
    : state.messageType === 'success' ? 'green'
    : 'gray'

  return (
    <Box flexDirection="column" width="100%">
      <Box>
        <Text bold color="magenta"> Host Manager</Text>
        <Text color="gray">  |  Tab 切换面板  s 保存  q 退出</Text>
      </Box>

      <Box marginY={1}>
        <Sidebar
          groups={state.groups}
          selectedGroupId={state.selectedGroupId}
          sidebarFocus={state.sidebarFocus}
          creatingGroup={state.creatingGroup}
          createValue={state.createValue}
          renamingGroup={state.renamingGroup}
          renameValue={state.renameValue}
          onSelect={selectGroup}
          onToggle={toggleGroup}
          onDelete={deleteGroup}
          onStartCreate={startCreateGroup}
          onConfirmCreate={confirmCreateGroup}
          onCancelCreate={cancelCreateGroup}
          onCreateValueChange={val => setState(prev => ({ ...prev, createValue: val }))}
          onStartRename={startRenameGroup}
          onConfirmRename={confirmRenameGroup}
          onCancelRename={cancelRenameGroup}
          onRenameValueChange={val => setState(prev => ({ ...prev, renameValue: val }))}
        />

        <Box marginLeft={1} flexGrow={1}>
          <Detail
            key={selectedGroup?.id ?? 'none'}
            group={selectedGroup}
            sidebarFocus={state.sidebarFocus}
            bulkInput={state.bulkInput}
            bulkInputValue={state.bulkInputValue}
            refreshVersion={refreshVersion}
            onUpdateBulkInput={updateBulkInput}
            onConfirmBulkInput={confirmBulkInput}
            onCancelBulkInput={cancelBulkInput}
            onStartBulkInput={startBulkInput}
          />
        </Box>
      </Box>

      {state.message && (
        <Box>
          <Text color={msgColor}>  {state.message}</Text>
        </Box>
      )}
    </Box>
  )
}
