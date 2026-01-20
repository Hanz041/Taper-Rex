import { TeamsService } from './teams.service';
import { CreateTeamDto } from './dto/create-team.dto';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto';
import { UpdateTeamDto } from './dto/update-team.dto';
export declare class TeamsController {
    private readonly teamsService;
    constructor(teamsService: TeamsService);
    uploadTaskAttachment(id: number, file: Express.Multer.File): Promise<{
        id: number;
        title: string;
        status: string;
        deadline: Date | null;
        attachment: string | null;
        teamId: number;
    }>;
    getAllTeams(): Promise<{
        progress: number;
        tasks: {
            id: number;
            title: string;
            status: string;
            deadline: Date | null;
            attachment: string | null;
            teamId: number;
        }[];
        name: string;
        id: number;
    }[]>;
    getTeam(id: number): Promise<{
        progress: number;
        tasks: {
            id: number;
            title: string;
            status: string;
            deadline: Date | null;
            attachment: string | null;
            teamId: number;
        }[];
        name: string;
        id: number;
    }>;
    createTeam(createTeamDto: CreateTeamDto): Promise<{
        name: string;
        id: number;
    }>;
    createTask(id: number, createTaskDto: CreateTaskDto): Promise<{
        id: number;
        title: string;
        status: string;
        deadline: Date | null;
        attachment: string | null;
        teamId: number;
    }>;
    updateTaskStatus(id: number, updateTaskStatusDto: UpdateTaskStatusDto): Promise<{
        id: number;
        title: string;
        status: string;
        deadline: Date | null;
        attachment: string | null;
        teamId: number;
    }>;
    updateTeam(id: number, updateTeamDto: UpdateTeamDto): Promise<{
        name: string;
        id: number;
    }>;
    deleteTeam(id: number): Promise<{
        name: string;
        id: number;
    }>;
    deleteTask(id: number): Promise<{
        id: number;
        title: string;
        status: string;
        deadline: Date | null;
        attachment: string | null;
        teamId: number;
    }>;
    renameTask(id: number, title: string): Promise<{
        id: number;
        title: string;
        status: string;
        deadline: Date | null;
        attachment: string | null;
        teamId: number;
    }>;
}
