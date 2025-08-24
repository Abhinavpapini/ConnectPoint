
import { type Task } from '@/components/kanban-board';

type Team = 'general' | 'design' | 'frontend' | 'backend';
const teams: Team[] = ['general', 'design', 'frontend', 'backend'];

const assignRandomTeam = (task: Omit<Task, 'updates' | 'pendingUpdate' | 'team'> & { team?: Team }): Omit<Task, 'updates' | 'pendingUpdate'> => {
  if (task.team) {
    return task as Omit<Task, 'updates' | 'pendingUpdate'>;
  }
  return {
    ...task,
    team: teams[Math.floor(Math.random() * teams.length)],
  };
};

const rawTasks: (Omit<Task, 'updates' | 'pendingUpdate' | 'team'> & { team?: Team })[] = [
    {
      id: 'task-1',
      title: 'Design final UI mockups for the new landing page',
      priority: 'High',
      assignee: { name: 'Alice', avatar: 'https://placehold.co/32x32.png' },
      progress: 15,
      dueDate: new Date(new Date().setDate(new Date().getDate() + 2)),
      team: 'design',
    },
    {
      id: 'task-2',
      title: 'Setup CI/CD pipeline',
      priority: 'Medium',
      assignee: { name: 'Bob', avatar: 'https://placehold.co/32x32.png' },
      progress: 0,
      dueDate: new Date(new Date().setDate(new Date().getDate() + 5)),
      team: 'backend',
    },
    {
      id: 'task-3',
      title: 'Develop user authentication flow',
      priority: 'High',
      assignee: { name: 'Charlie', avatar: 'https://placehold.co/32x32.png' },
      progress: 75,
      dueDate: new Date(new Date().setDate(new Date().getDate() + 7)),
      team: 'frontend',
    },
    {
      id: 'task-4',
      title: 'Initial project setup and dependency installation',
      priority: 'Low',
      assignee: { name: 'David', avatar: 'https://placehold.co/32x32.png' },
      progress: 100,
      dueDate: new Date(new Date().setDate(new Date().getDate() - 2)),
      team: 'general',
    },
     {
      id: 'task-5',
      title: 'Create style guide document',
      priority: 'Low',
      assignee: { name: 'Alice', avatar: 'https://placehold.co/32x32.png' },
      progress: 100,
      dueDate: new Date(new Date().setDate(new Date().getDate() - 5)),
      team: 'design',
    },
    {
      id: 'task-6',
      title: 'Fix responsive layout bugs on mobile',
      priority: 'High',
      assignee: { name: 'Charlie', avatar: 'https://placehold.co/32x32.png' },
      progress: 50,
      dueDate: new Date(new Date().setDate(new Date().getDate() + 3)),
      // This task has no team, it will be assigned randomly.
    },
    {
      id: 'task-7',
      title: 'Integrate with third-party payment gateway',
      priority: 'Medium',
      assignee: { name: 'Bob', avatar: 'https://placehold.co/32x32.png' },
      progress: 25,
      dueDate: new Date(new Date().setDate(new Date().getDate() + 10)),
      team: 'backend',
    }
];


export const initialTasks: Omit<Task, 'updates' | 'pendingUpdate'>[] = rawTasks.map(assignRandomTeam);
