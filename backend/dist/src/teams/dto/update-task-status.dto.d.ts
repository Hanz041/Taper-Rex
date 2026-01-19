export declare const TASK_STATUSES: readonly ["TODO", "DOING", "DONE"];
export type TaskStatusType = typeof TASK_STATUSES[number];
export declare class UpdateTaskStatusDto {
    status: string;
}
