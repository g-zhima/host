export interface HostEntry {
    id: string;
    ip: string;
    domain: string;
    comment: string;
}
export interface Group {
    id: string;
    name: string;
    enabled: boolean;
    entries: HostEntry[];
    rawLines: string[];
}
export interface AppState {
    groups: Group[];
    selectedGroupId: string | null;
    sidebarFocus: boolean;
    message: string;
    messageType: 'info' | 'error' | 'success';
    creatingGroup: boolean;
    renamingGroup: boolean;
    renameValue: string;
    createValue: string;
    bulkInput: boolean;
    bulkInputValue: string;
}
