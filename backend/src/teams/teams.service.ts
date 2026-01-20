import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TeamsService {
    constructor(private prisma: PrismaService) { }

    // Set attachment file ke task
    async setTaskAttachment(taskId: number, filename: string) {
        return this.prisma.task.update({
            where: { id: taskId },
            data: { attachment: filename },
        });
    }

    async getAllTeams() {
        const teams = await this.prisma.team.findMany({
            include: { tasks: true },
        });

        return teams.map(team => ({
            ...team,
            progress: this.calculateProgress(team.tasks),
        }));
    }

    async findAll() {
        return this.prisma.team.findMany();
    }

    async getTeamWithProgress(teamId: number) {
        const team = await this.prisma.team.findUnique({
            where: { id: teamId },
            include: { tasks: true },
        });

        if (!team) {
            throw new NotFoundException(`Team with ID ${teamId} not found`);
        }

        const progress = this.calculateProgress(team.tasks);

        return {
            ...team,
            progress,
        };
    }

    async createTeam(name: string) {
        return this.prisma.team.create({
            data: {
                name,
            },
        });
    }

    async createTask(teamId: number, title: string, deadline?: string) {
        return this.prisma.task.create({
            data: {
                title,
                status: 'TODO',
                teamId,
                deadline: deadline ? new Date(deadline) : undefined,
            },
        });
    }

    async updateTaskStatus(taskId: number, status: string) {
        return this.prisma.task.update({
            where: { id: taskId },
            data: { status },
        });
    }

    async updateTeam(teamId: number, name: string) {
        return this.prisma.team.update({
            where: { id: teamId },
            data: { name },
        });
    }

    // Tambah fungsi delete team (project)
    async deleteTeam(teamId: number) {
        // Hapus semua task yang terkait dengan team terlebih dahulu (jika perlu)
        await this.prisma.task.deleteMany({ where: { teamId } });
        return this.prisma.team.delete({ where: { id: teamId } });
    }

    // Tambah fungsi delete task
    async deleteTask(taskId: number) {
        return this.prisma.task.delete({ where: { id: taskId } });
    }

    // Tambah fungsi rename task
    async renameTask(taskId: number, title: string) {
        return this.prisma.task.update({ where: { id: taskId }, data: { title } });
    }

    // OOP Requirement: Encapsulated progress logic
    private calculateProgress(tasks: any[]): number {
        if (!tasks || tasks.length === 0) return 0;

        const doneTasks = tasks.filter((task) => task.status === 'DONE').length;
        const totalTasks = tasks.length;

        // Calculate percentage and round to 2 decimal places
        return parseFloat(((doneTasks / totalTasks) * 100).toFixed(2));
    }
}
