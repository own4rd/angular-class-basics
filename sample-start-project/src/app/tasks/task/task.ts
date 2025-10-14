import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
// import { DatePipe } from '@angular/common';
// import { Card } from "../../shared/card/card";
import { ITask } from './task.model';
import { TasksService } from '../tasks.service';


@Component({
  selector: 'app-task',
  standalone: false,
  // imports: [Card, DatePipe], -> standalone: true
  templateUrl: './task.html',
  styleUrl: './task.css'
})
export class Task {
  @Input({required: true}) task!: ITask;
  private taskService = inject(TasksService);

  onCompleteTask() {
    this.taskService.removeTask(this.task.id);
  }
}
