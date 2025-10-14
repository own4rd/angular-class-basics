import { Injectable } from "@angular/core";
import { INewTask } from "./new-task/new-task.model";

@Injectable({providedIn: 'root'})
export class TasksService {
    private tasks = [
    {
      id: "t1",
      userId: "u1",
      title: "Task 1",
      summary: "Description for Task 1",
      dueDate: "2025-12-31"
    },
    {
      id: "t2",
      userId: "u2",
      title: "Task 2",
      summary: "Description for Task 2",
      dueDate: "2025-11-30"
    },
    {
      id: "t3",
      userId: "u1",
      title: "Task 3",
      summary: "Description for Task 3",
      dueDate: "2025-10-15"
    },
    {
      id: "t4",
      userId: "u3",
      title: "Task 4",
      summary: "Description for Task 4",
      dueDate: "2025-09-20"
    },
  ]

  constructor() {
    const tasks = localStorage.getItem('tasks');
    if (tasks) {
      this.tasks = JSON.parse(tasks);
    }
  }

  getUserTasks(userId: string) {
    return this.tasks.filter(t => t.userId === userId);
  }

  addTask(newTask: INewTask, userId: string) {
    const newTaskId = `t${Math.floor(Math.random() * 10000)}`;
    this.tasks.unshift({
      id: newTaskId,
      userId: userId,
      title: newTask.title,
      summary: newTask.summary,
      dueDate: newTask.dueDate
    });
    this.saveTasks();
  }

  removeTask(taskId: string) {
    this.tasks = this.tasks.filter(t => t.id !== taskId);
    this.saveTasks();
  }

  private saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }
}