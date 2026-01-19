# Implement "Create New Project" Functionality

## Goal Description
Allow users to create new projects (teams) from the dashboard. This involves adding a backend endpoint to create a team and a frontend modal to input the project name.

## User Review Required
> [!NOTE]
> The backend uses Prisma for persistence, so changes will be saved to the database.

## Proposed Changes

### Backend
#### [MODIFY] [teams.controller.ts](file:///g:/Visual%20Studio%20Code/JOKI/EDUWORK/backend/src/teams/teams.controller.ts)
- Add `@Post('teams')` endpoint.
- Use `CreateTeamDto`.

#### [MODIFY] [teams.service.ts](file:///g:/Visual%20Studio%20Code/JOKI/EDUWORK/backend/src/teams/teams.service.ts)
- Add `createTeam(name: string)` method.
- Generate new ID and initialize empty tasks array.

#### [NEW] [create-team.dto.ts](file:///g:/Visual%20Studio%20Code/JOKI/EDUWORK/backend/src/teams/dto/create-team.dto.ts)
- Define `CreateTeamDto` with `name` string property.

### Frontend
#### [MODIFY] [ProjectList.tsx](file:///g:/Visual%20Studio%20Code/JOKI/EDUWORK/frontend/src/pages/ProjectList.tsx)
- Add state for `isCreateModalOpen`.
- Implement a Modal component (or inline it if simple) for entering project name.
- Add `handleCreateProject` function to call API and refresh list.
- Make the "Create New Project" card clickable.

## Verification Plan

### Automated Tests
- None planned for this MVP phase.

### Manual Verification
1.  Open the dashboard.
2.  Click "Create New Project" card.
3.  Verify modal appears.
4.  Enter a name (e.g., "Beta Project") and submit.
5.  Verify modal closes and "Beta Project" appears in the list.
6.  Click the new project to ensure navigation works.
