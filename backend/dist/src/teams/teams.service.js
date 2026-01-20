"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeamsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let TeamsService = class TeamsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async setTaskAttachment(taskId, filename) {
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
    async getTeamWithProgress(teamId) {
        const team = await this.prisma.team.findUnique({
            where: { id: teamId },
            include: { tasks: true },
        });
        if (!team) {
            throw new common_1.NotFoundException(`Team with ID ${teamId} not found`);
        }
        const progress = this.calculateProgress(team.tasks);
        return {
            ...team,
            progress,
        };
    }
    async createTeam(name) {
        return this.prisma.team.create({
            data: {
                name,
            },
        });
    }
    async createTask(teamId, title, deadline) {
        return this.prisma.task.create({
            data: {
                title,
                status: 'TODO',
                teamId,
                deadline: deadline ? new Date(deadline) : undefined,
            },
        });
    }
    async updateTaskStatus(taskId, status) {
        return this.prisma.task.update({
            where: { id: taskId },
            data: { status },
        });
    }
    async updateTeam(teamId, name) {
        return this.prisma.team.update({
            where: { id: teamId },
            data: { name },
        });
    }
    async deleteTeam(teamId) {
        await this.prisma.task.deleteMany({ where: { teamId } });
        return this.prisma.team.delete({ where: { id: teamId } });
    }
    async deleteTask(taskId) {
        return this.prisma.task.delete({ where: { id: taskId } });
    }
    async renameTask(taskId, title) {
        return this.prisma.task.update({ where: { id: taskId }, data: { title } });
    }
    calculateProgress(tasks) {
        if (!tasks || tasks.length === 0)
            return 0;
        const doneTasks = tasks.filter((task) => task.status === 'DONE').length;
        const totalTasks = tasks.length;
        return parseFloat(((doneTasks / totalTasks) * 100).toFixed(2));
    }
};
exports.TeamsService = TeamsService;
exports.TeamsService = TeamsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], TeamsService);
//# sourceMappingURL=teams.service.js.map