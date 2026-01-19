import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.task.deleteMany();
  await prisma.team.deleteMany();

  // Create Team 1 with sample tasks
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
