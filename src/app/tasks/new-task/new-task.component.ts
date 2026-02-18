import { Component, Output, EventEmitter, inject, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { type NewTaskData } from '../task/task.model';
import { TasksService } from '../tasks.service';

@Component({
  selector: 'app-new-task',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css',
})
export class NewTaskComponent {
  @Input({ required: true }) userId!: string;
  @Output() close = new EventEmitter<void>();
  eneteredTitle = '';
  eneteredSummary = '';
  eneteredDate = '';

  private taskService = inject(TasksService);

  onCancel() {
    this.close.emit();
  }

  onSubmit() {
    // this.add.emit({
    //   title: this.eneteredTitle,
    //   summary: this.eneteredSummary,
    //   date: this.eneteredDate,
    // });
    this.taskService.addTask(
      {
        title: this.eneteredTitle,
        summary: this.eneteredSummary,
        date: this.eneteredDate,
      },
      this.userId
    );
    this.close.emit();
  }
}
