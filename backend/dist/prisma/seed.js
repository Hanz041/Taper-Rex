"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    await prisma.task.deleteMany();
    await prisma.team.deleteMany();
    const team = await prisma.team.create({
        data: {
            id: 1,
            name: 'Team Alpha',
            tasks: {
                create: [
                    { title: 'Design UI Wireframes', status: 'TODO' },
                    { title: 'Setup Database Schema', status: 'TODO' },
                    { title: 'Create API Endpoints', status: 'DOING' },
                    { title: 'Write Documentation', status: 'DOING' },
                    { title: 'Project Planning', status: 'DONE' },
                    { title: 'Requirements Gathering', status: 'DONE' },
                ],
            },
        },
    });
    console.log(`Created team: ${team.name} with ID: ${team.id}`);
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map