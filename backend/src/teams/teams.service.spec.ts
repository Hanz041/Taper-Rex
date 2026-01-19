import { Test, TestingModule } from '@nestjs/testing';
import { TeamsService } from './teams.service';
import { PrismaService } from '../prisma/prisma.service';

describe('TeamsService', () => {
    let service: TeamsService;
    let prisma: PrismaService;

    const mockPrismaService = {
        team: {
            findUnique: jest.fn(),
        },
        task: {
            create: jest.fn(),
            update: jest.fn(),
        }
    };

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                TeamsService,
                {
                    provide: PrismaService,
                    useValue: mockPrismaService,
                },
            ],
        }).compile();

        service = module.get<TeamsService>(TeamsService);
        prisma = module.get<PrismaService>(PrismaService);
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    describe('calculateProgress', () => {
        // We test this via getTeamWithProgress since calculateProgress is private
        it('should calculate 0% progress when no tasks exist', async () => {
            mockPrismaService.team.findUnique.mockResolvedValue({
                id: 1,
                name: 'Team Test',
                tasks: [],
            });

            const result = await service.getTeamWithProgress(1);
            expect(result.progress).toBe(0);
        });

        it('should calculate 50% progress when 1/2 tasks are DONE', async () => {
            mockPrismaService.team.findUnique.mockResolvedValue({
                id: 1,
                name: 'Team Test',
                tasks: [
                    { status: 'DONE' },
                    { status: 'TODO' },
                ],
            });

            const result = await service.getTeamWithProgress(1);
            expect(result.progress).toBe(50.00);
        });

        it('should calculate 33.33% progress when 1/3 tasks are DONE', async () => {
            mockPrismaService.team.findUnique.mockResolvedValue({
                id: 1,
                name: 'Team Test',
                tasks: [
                    { status: 'DONE' },
                    { status: 'TODO' },
                    { status: 'DOING' },
                ],
            });

            const result = await service.getTeamWithProgress(1);
            expect(result.progress).toBe(33.33);
        });

        it('should calculate 100% progress when all tasks are DONE', async () => {
            mockPrismaService.team.findUnique.mockResolvedValue({
                id: 1,
                name: 'Team Test',
                tasks: [
                    { status: 'DONE' },
                    { status: 'DONE' },
                ],
            });

            const result = await service.getTeamWithProgress(1);
            expect(result.progress).toBe(100);
        });
    });
});
