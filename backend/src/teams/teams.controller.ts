import { Controller, Get, Post, Patch, Delete, Param, Body, ParseIntPipe, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { TeamsService } from './teams.service';
import { CreateTeamDto } from './dto/create-team.dto';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto';
import { UpdateTeamDto } from './dto/update-team.dto';

@Controller()
@UseGuards(AuthGuard('jwt'))
export class TeamsController {
    constructor(private readonly teamsService: TeamsService) { }

    @Get('teams')
    async getAllTeams() {
        return this.teamsService.getAllTeams();
    }

    @Get('teams/:id')
    async getTeam(@Param('id', ParseIntPipe) id: number) {
        return this.teamsService.getTeamWithProgress(id);
    }

    @Post('teams')
    async createTeam(@Body() createTeamDto: CreateTeamDto) {
        return this.teamsService.createTeam(createTeamDto.name);
    }

    @Post('teams/:id/tasks')
    async createTask(
        @Param('id', ParseIntPipe) id: number,
        @Body() createTaskDto: CreateTaskDto,
    ) {
        return this.teamsService.createTask(id, createTaskDto.title, createTaskDto.deadline);
    }

    @Patch('tasks/:id/status')
    async updateTaskStatus(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateTaskStatusDto: UpdateTaskStatusDto,
    ) {
        return this.teamsService.updateTaskStatus(id, updateTaskStatusDto.status);
    }

    @Patch('teams/:id')
    async updateTeam(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateTeamDto: UpdateTeamDto, // Note: Need to import UpdateTeamDto
    ) {
        return this.teamsService.updateTeam(id, updateTeamDto.name);
    }

    // Tambah endpoint delete team (project)
    @Delete('teams/:id')
    async deleteTeam(@Param('id', ParseIntPipe) id: number) {
        return this.teamsService.deleteTeam(id);
    }

    // Tambah endpoint delete task
    @Delete('tasks/:id')
    async deleteTask(@Param('id', ParseIntPipe) id: number) {
        return this.teamsService.deleteTask(id);
    }

    // Tambah endpoint rename task
    @Patch('tasks/:id')
    async renameTask(
        @Param('id', ParseIntPipe) id: number,
        @Body('title') title: string,
    ) {
        return this.teamsService.renameTask(id, title);
    }
}
