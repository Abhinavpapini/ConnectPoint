
'use client';
import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { PlusCircle, MessageSquare, Paperclip, Check, X } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Textarea } from './ui/textarea';
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/context/auth-context';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { useToast } from '@/hooks/use-toast';

type TaskStatus = 'todo' | 'inProgress' | 'done';

export type Task = {
  id: string;
  title: string;
  priority: 'High' | 'Medium' | 'Low';
  comments: number;
  attachments: number;
  assignee: { name: string; avatar: string };
  progress: number;
  dueDate: Date;
  status: TaskStatus;
  pendingUpdate?: {
    title: string;
    progress: number;
  };
};

const initialTasks: Task[] = [
    {
      id: 'task-1',
      title: 'Design final UI mockups for the new landing page',
      priority: 'High',
      comments: 3,
      attachments: 2,
      assignee: { name: 'Alice', avatar: 'https://placehold.co/32x32.png' },
      progress: 15,
      dueDate: new Date(new Date().setDate(new Date().getDate() + 2)),
      status: 'todo',
    },
    {
      id: 'task-2',
      title: 'Setup CI/CD pipeline',
      priority: 'Medium',
      comments: 0,
      attachments: 1,
      assignee: { name: 'Bob', avatar: 'https://placehold.co/32x32.png' },
      progress: 0,
      dueDate: new Date(new Date().setDate(new Date().getDate() + 5)),
      status: 'todo',
    },
    {
      id: 'task-3',
      title: 'Develop user authentication flow',
      priority: 'High',
      comments: 5,
      attachments: 3,
      assignee: { name: 'Charlie', avatar: 'https://placehold.co/32x32.png' },
      progress: 75,
      dueDate: new Date(new Date().setDate(new Date().getDate() + 7)),
      status: 'inProgress',
    },
    {
      id: 'task-4',
      title: 'Initial project setup and dependency installation',
      priority: 'Low',
      comments: 1,
      attachments: 0,
      assignee: { name: 'David', avatar: 'https://placehold.co/32x32.png' },
      progress: 100,
      dueDate: new Date(new Date().setDate(new Date().getDate() - 2)),
      status: 'done',
    },
];


const priorityColors = {
  High: 'bg-red-500 hover:bg-red-600',
  Medium: 'bg-yellow-500 hover:bg-yellow-600',
  Low: 'bg-green-500 hover:bg-green-600',
};

const TaskCard = ({ task, onUpdate, onApprove, onReject }: { task: Task; onUpdate: (task: Task, update: Partial<Task>) => void; onApprove: (taskId: string) => void; onReject: (taskId: string) => void; }) => {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [updatedTitle, setUpdatedTitle] = useState(task.pendingUpdate?.title || task.title);
  const [updatedProgress, setUpdatedProgress] = useState(task.pendingUpdate?.progress ?? task.progress);
  const { toast } = useToast();


  const handleSubmitUpdate = () => {
    if (user?.role === 'admin') {
      onUpdate(task, { title: updatedTitle, progress: updatedProgress });
       toast({ title: "Task Updated", description: "The task has been updated successfully." });
    } else {
      onUpdate(task, {
        pendingUpdate: {
          title: updatedTitle,
          progress: updatedProgress,
        }
      });
      toast({ title: "Update Submitted", description: "Your task update is pending admin approval." });
    }
    setOpen(false);
  };
  
  const handleApprove = () => {
    onApprove(task.id);
    toast({ title: "Update Approved", description: "The task has been updated." });
  }
  
  const handleReject = () => {
    onReject(task.id);
    toast({ variant: 'destructive', title: "Update Rejected", description: "The pending update has been rejected." });
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Card className="mb-4 cursor-grab active:cursor-grabbing hover:shadow-lg transition-shadow duration-200 bg-card">
          {task.pendingUpdate && <div className="w-full h-1 bg-yellow-400 rounded-t-lg"></div>}
          <CardContent className="p-4">
            <p className="font-medium mb-2">{task.title}</p>
             {task.pendingUpdate && (
              <p className="text-xs text-yellow-600 dark:text-yellow-400 font-semibold mb-2">Pending Approval: "{task.pendingUpdate.title}" at {task.pendingUpdate.progress}%</p>
            )}
            <div className="flex justify-between items-center text-sm text-muted-foreground mb-2">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <MessageSquare className="w-4 h-4" />
                  <span>{task.comments}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Paperclip className="w-4 h-4" />
                  <span>{task.attachments}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge
                  className={`text-white text-xs ${
                    priorityColors[task.priority as keyof typeof priorityColors]
                  }`}
                >
                  {task.priority}
                </Badge>
                <Avatar className="h-6 w-6">
                  <AvatarImage src={task.assignee.avatar} alt={task.assignee.name} />
                  <AvatarFallback>{task.assignee.name.charAt(0)}</AvatarFallback>
                </Avatar>
              </div>
            </div>
            {task.progress !== undefined && (
              <div className="flex items-center gap-2">
                  <Progress value={task.progress} className="w-[80%]" />
                  <span className="text-xs text-muted-foreground">{task.progress}%</span>
              </div>
            )}
          </CardContent>
        </Card>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Update Task</DialogTitle>
        </DialogHeader>
        <div className="py-4 space-y-4">
           {task.pendingUpdate && user?.role === 'admin' && (
              <Card className="bg-yellow-50 dark:bg-yellow-900/20 border-yellow-300">
                  <CardHeader>
                      <CardTitle className="text-base text-yellow-800 dark:text-yellow-300">Pending Approval</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm space-y-2">
                      <p><strong>New Title:</strong> {task.pendingUpdate.title}</p>
                      <p><strong>New Progress:</strong> {task.pendingUpdate.progress}%</p>
                      <div className="flex gap-2 pt-2">
                          <Button size="sm" className="bg-green-500 hover:bg-green-600" onClick={handleApprove}><Check className="mr-2 h-4 w-4"/>Approve</Button>
                          <Button size="sm" variant="destructive" onClick={handleReject}><X className="mr-2 h-4 w-4" />Reject</Button>
                      </div>
                  </CardContent>
              </Card>
            )}
          <div>
            <Label htmlFor="task-title">Title</Label>
            <Input id="task-title" value={updatedTitle} onChange={(e) => setUpdatedTitle(e.target.value)} />
          </div>
          <div>
            <Label htmlFor="task-progress">Progress ({updatedProgress}%)</Label>
            <Slider
                id="task-progress"
                min={0} 
                max={100} 
                step={5} 
                value={[updatedProgress]}
                onValueChange={(val) => setUpdatedProgress(val[0])}
            />
          </div>
          <Textarea placeholder="Add a comment or update..." />
          
        </div>
        <DialogFooter className="sm:justify-between">
           <Button variant="outline">Attach File</Button>
           <div className="flex gap-2">
            <DialogClose asChild>
                <Button variant="ghost">Cancel</Button>
            </DialogClose>
            <Button onClick={handleSubmitUpdate}>Submit Update</Button>
           </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

const AddTaskDialog = ({ onAddTask }: { onAddTask: (task: Omit<Task, 'id' | 'comments' | 'attachments'>) => void }) => {
    const [open, setOpen] = useState(false);
    const [title, setTitle] = useState('');
    const [priority, setPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
    const { toast } = useToast();

    const handleAddTask = () => {
        if (!title) {
             toast({ variant: 'destructive', title: "Task title is required." });
            return;
        }
        onAddTask({
            title,
            priority,
            assignee: { name: 'David', avatar: 'https://placehold.co/32x32.png' },
            progress: 0,
            dueDate: new Date(),
            status: 'todo',
        });
        setTitle('');
        setPriority('Medium');
        setOpen(false);
        toast({ title: "Task Added", description: "A new task has been added to the board." });
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Task
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Add a New Task</DialogTitle>
                </DialogHeader>
                <div className="py-4 space-y-4">
                    <div>
                        <Label htmlFor="new-task-title">Task Title</Label>
                        <Input id="new-task-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Deploy to production"/>
                    </div>
                    <div>
                        <Label htmlFor="new-task-priority">Priority</Label>
                        <Select onValueChange={(val: 'High' | 'Medium' | 'Low') => setPriority(val)} defaultValue={priority}>
                            <SelectTrigger id="new-task-priority">
                                <SelectValue placeholder="Select priority" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="High">High</SelectItem>
                                <SelectItem value="Medium">Medium</SelectItem>
                                <SelectItem value="Low">Low</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <DialogFooter>
                     <DialogClose asChild>
                        <Button variant="ghost">Cancel</Button>
                    </DialogClose>
                    <Button onClick={handleAddTask}>Add Task</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};


const KanbanColumn = ({
  title,
  tasks,
  onUpdate,
  onApprove,
  onReject
}: {
  title: string;
  tasks: Task[];
  onUpdate: (task: Task, update: Partial<Task>) => void;
  onApprove: (taskId: string) => void;
  onReject: (taskId: string) => void;
}) => (
  <div className="w-full md:w-1/3 bg-muted/50 rounded-lg p-4">
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-lg font-semibold">{title}</h2>
      <Badge variant="secondary">{tasks.length}</Badge>
    </div>
    <div className="space-y-4 h-[calc(100vh-18rem)] overflow-y-auto pr-2">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onUpdate={onUpdate} onApprove={onApprove} onReject={onReject} />
      ))}
    </div>
  </div>
);

export default function KanbanBoard() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const { toast } = useToast();

  const handleAddTask = (newTaskData: Omit<Task, 'id' | 'comments' | 'attachments'>) => {
    const newTask: Task = {
        ...newTaskData,
        id: `task-${Date.now()}`,
        comments: 0,
        attachments: 0,
    };
    setTasks(prevTasks => [newTask, ...prevTasks]);
  };
  
  const handleUpdateTask = (task: Task, update: Partial<Task>) => {
    setTasks(tasks.map(t => (t.id === task.id ? { ...t, ...update } : t)));
  };

  const handleApproveUpdate = (taskId: string) => {
    setTasks(tasks.map(t => {
      if (t.id === taskId && t.pendingUpdate) {
        const { title, progress } = t.pendingUpdate;
        return { ...t, title, progress, pendingUpdate: undefined };
      }
      return t;
    }));
  };

  const handleRejectUpdate = (taskId: string) => {
    setTasks(tasks.map(t => {
      if (t.id === taskId) {
        return { ...t, pendingUpdate: undefined };
      }
      return t;
    }));
  };

  const categorizedTasks = {
    todo: tasks.filter(t => t.status === 'todo'),
    inProgress: tasks.filter(t => t.status === 'inProgress'),
    done: tasks.filter(t => t.status === 'done'),
  }

  return (
    <div>
        <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold">Task Board</h1>
            <AddTaskDialog onAddTask={handleAddTask}/>
        </div>
        <div className="flex flex-col md:flex-row gap-6">
            <KanbanColumn title="To Do" tasks={categorizedTasks.todo} onUpdate={handleUpdateTask} onApprove={handleApproveUpdate} onReject={handleRejectUpdate}/>
            <KanbanColumn title="In Progress" tasks={categorizedTasks.inProgress} onUpdate={handleUpdateTask} onApprove={handleApproveUpdate} onReject={handleRejectUpdate}/>
            <KanbanColumn title="Done" tasks={categorizedTasks.done} onUpdate={handleUpdateTask} onApprove={handleApproveUpdate} onReject={handleRejectUpdate}/>
        </div>
    </div>
  );
}
