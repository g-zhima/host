import { Group } from '../types.js';
interface SidebarProps {
    groups: Group[];
    selectedGroupId: string | null;
    sidebarFocus: boolean;
    creatingGroup: boolean;
    createValue: string;
    renamingGroup: boolean;
    renameValue: string;
    onSelect: (id: string) => void;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
    onStartCreate: () => void;
    onConfirmCreate: () => void;
    onCancelCreate: () => void;
    onCreateValueChange: (val: string) => void;
    onStartRename: () => void;
    onConfirmRename: () => void;
    onCancelRename: () => void;
    onRenameValueChange: (val: string) => void;
}
export declare function Sidebar({ groups, selectedGroupId, sidebarFocus, creatingGroup, createValue, renamingGroup, renameValue, onSelect, onToggle, onDelete, onStartCreate, onConfirmCreate, onCancelCreate, onCreateValueChange, onStartRename, onConfirmRename, onCancelRename, onRenameValueChange, }: SidebarProps): import("react").JSX.Element;
export {};
