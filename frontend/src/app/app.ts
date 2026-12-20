import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  ApplicationStatus,
  JobApplication,
  JobApplicationService
} from './job-application.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <main style="max-width: 820px; margin: 2rem auto; padding: 0 1rem;">
      <h1>Job Application Tracker</h1>

      <form [formGroup]="form" (ngSubmit)="onSubmit()" style="display: grid; gap: 0.75rem; background: #fff; padding: 1rem; border-radius: 8px; border: 1px solid #e2e8f0; margin-bottom: 1.5rem;">
        <input formControlName="companyName" placeholder="Company name *" style="padding: 0.5rem;" />
        <input formControlName="roleTitle" placeholder="Role title *" style="padding: 0.5rem;" />
        <input type="date" formControlName="appliedDate" style="padding: 0.5rem;" />
        <select formControlName="status" style="padding: 0.5rem;">
          @for (s of statuses; track s) {
            <option [value]="s">{{ s }}</option>
          }
        </select>
        <textarea formControlName="notes" placeholder="Notes (interview prep, link, contact)" style="padding: 0.5rem;"></textarea>
        <button type="submit" [disabled]="form.invalid" style="padding: 0.6rem 1rem; cursor: pointer;">Add Application</button>
      </form>

      <div style="display: flex; gap: 0.75rem; margin-bottom: 1rem;">
        <input
          #searchInput
          (input)="onSearch(searchInput.value)"
          placeholder="Search company or role..."
          style="flex: 1; padding: 0.5rem;"
        />
        <select #statusSelect (change)="onStatusFilter(statusSelect.value)" style="padding: 0.5rem;">
          <option value="">All Statuses</option>
          @for (s of statuses; track s) {
            <option [value]="s">{{ s }}</option>
          }
        </select>
      </div>

      @for (item of applications; track item.id) {
        <div style="background: #fff; border: 1px solid #cbd5e1; border-radius: 8px; padding: 0.85rem; margin-bottom: 0.6rem;">
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; flex-wrap: wrap;">
            <div>
              <strong>{{ item.companyName }}</strong> — {{ item.roleTitle }} ({{ item.appliedDate }})
            </div>
            <div style="display: flex; gap: 0.5rem;">
              <select
                [value]="item.status"
                (change)="changeStatus(item, $any($event.target).value)"
                style="padding: 0.35rem;"
              >
                @for (s of statuses; track s) {
                  <option [value]="s">{{ s }}</option>
                }
              </select>
              <button type="button" (click)="remove(item.id!)" style="padding: 0.35rem 0.65rem; cursor: pointer;">Delete</button>
            </div>
          </div>
          @if (item.notes) {
            <p style="margin: 0.5rem 0 0; color: #475569;">{{ item.notes }}</p>
          }
        </div>
      } @empty {
        <p>No applications found.</p>
      }
    </main>
  `
})
export class App implements OnInit {
  private service = inject(JobApplicationService);
  private fb = inject(FormBuilder);

  statuses: ApplicationStatus[] = ['APPLIED', 'INTERVIEW', 'OFFER', 'REJECTED'];
  applications: JobApplication[] = [];
  currentStatus = '';
  currentSearch = '';

  form = this.fb.nonNullable.group({
    companyName: ['', Validators.required],
    roleTitle: ['', Validators.required],
    appliedDate: [new Date().toISOString().slice(0, 10), Validators.required],
    status: ['APPLIED' as ApplicationStatus, Validators.required],
    notes: ['']
  });

  ngOnInit(): void {
    this.loadApplications();
  }

  loadApplications(): void {
    this.service.getApplications(this.currentStatus, this.currentSearch).subscribe({
      next: (data) => (this.applications = data),
      error: (err) => console.error('Failed to load applications', err)
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.service.createApplication(this.form.getRawValue()).subscribe({
      next: () => {
        this.form.reset({
          companyName: '',
          roleTitle: '',
          appliedDate: new Date().toISOString().slice(0, 10),
          status: 'APPLIED',
          notes: ''
        });
        this.loadApplications();
      }
    });
  }

  onSearch(value: string): void {
    this.currentSearch = value.trim();
    this.loadApplications();
  }

  onStatusFilter(value: string): void {
    this.currentStatus = value;
    this.loadApplications();
  }

  changeStatus(item: JobApplication, status: ApplicationStatus): void {
    if (!item.id) return;
    this.service.updateStatus(item.id, { ...item, status }).subscribe({
      next: () => this.loadApplications()
    });
  }

  remove(id: number): void {
    this.service.deleteApplication(id).subscribe({
      next: () => this.loadApplications()
    });
  }
}
