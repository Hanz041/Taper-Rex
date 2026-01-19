import { IsNotEmpty, IsIn } from 'class-validator';

export const TASK_STATUSES = ['TODO', 'DOING', 'DONE'] as const;
export type TaskStatusType = typeof TASK_STATUSES[number];

export class UpdateTaskStatusDto {
    @IsNotEmpty()
    @IsIn(TASK_STATUSES, { message: 'Status must be one of: TODO, DOING, DONE' })
    status: string;
}
