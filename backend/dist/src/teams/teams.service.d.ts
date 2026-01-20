import { PrismaService } from '../prisma/prisma.service';
export declare class TeamsService {
    private prisma;
    constructor(prisma: PrismaService);
    setTaskAttachment(taskId: number, filename: string): Promise<{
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
    findAll(): Promise<{
        name: string;
        id: number;
    }[]>;
    getTeamWithProgress(teamId: number): Promise<{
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
    createTeam(name: string): Promise<{
        name: string;
        id: number;
    }>;
    createTask(teamId: number, title: string, deadline?: string): Promise<{
        id: number;
        title: string;
        status: string;
        deadline: Date | null;
        attachment: string | null;
        teamId: number;
    }>;
    updateTaskStatus(taskId: number, status: string): Promise<{
        id: number;
        title: string;
        status: string;
        deadline: Date | null;
        attachment: string | null;
        teamId: number;
    }>;
    updateTeam(teamId: number, name: string): Promise<{
        name: string;
        id: number;
    }>;
    deleteTeam(teamId: number): Promise<{
        name: string;
        id: number;
    }>;
    deleteTask(taskId: number): Promise<{
        id: number;
        title: string;
        status: string;
        deadline: Date | null;
        attachment: string | null;
        teamId: number;
    }>;
    renameTask(taskId: number, title: string): Promise<{
        id: number;
        title: string;
        status: string;
        deadline: Date | null;
        attachment: string | null;
        teamId: number;
    }>;
    private calculateProgress;
}
