import { Injectable } from '@angular/core';
import { MessageService } from 'primeng/api';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  constructor(private messageService: MessageService) {}

  success(message: string, title: string = 'Success'): void {
    this.messageService.add({
      severity: 'success',
      summary: title,
      detail: message,
      life: 3000
    });
  }

  error(message: string, title: string = 'Error'): void {
    this.messageService.add({
      severity: 'error',
      summary: title,
      detail: message,
      life: 5000
    });
  }

  warning(message: string, title: string = 'Warning'): void {
    this.messageService.add({
      severity: 'warn',
      summary: title,
      detail: message,
      life: 4000
    });
  }

  info(message: string, title: string = 'Info'): void {
    this.messageService.add({
      severity: 'info',
      summary: title,
      detail: message,
      life: 3000
    });
  }

  clear(): void {
    this.messageService.clear();
  }

  // Specific business notifications
  recordCreated(entityName: string): void {
    this.success(`${entityName} created successfully`);
  }

  recordUpdated(entityName: string): void {
    this.success(`${entityName} updated successfully`);
  }

  recordDeleted(entityName: string): void {
    this.success(`${entityName} deleted successfully`);
  }

  operationFailed(operation: string): void {
    this.error(`Failed to ${operation}. Please try again.`);
  }

  validationError(message: string = 'Please check the form for errors'): void {
    this.warning(message, 'Validation Error');
  }
}
