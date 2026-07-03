import { Group } from '../types.js';
interface DetailProps {
    group: Group | null;
    sidebarFocus: boolean;
    bulkInput: boolean;
    bulkInputValue: string;
    refreshVersion: number;
    onUpdateBulkInput: (value: string) => void;
    onConfirmBulkInput: () => void;
    onCancelBulkInput: () => void;
    onStartBulkInput: () => void;
}
export declare function Detail({ group, sidebarFocus, bulkInput, bulkInputValue, refreshVersion, onUpdateBulkInput, onConfirmBulkInput, onCancelBulkInput, onStartBulkInput, }: DetailProps): import("react").JSX.Element;
export {};
