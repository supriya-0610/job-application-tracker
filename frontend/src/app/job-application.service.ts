import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export type ApplicationStatus = 'APPLIED' | 'INTERVIEW' | 'OFFER' | 'REJECTED';

export interface JobApplication {
  id?: number;
  companyName: string;
  roleTitle: string;
  appliedDate: string;
  status: ApplicationStatus;
  notes?: string;
}

@Injectable({ providedIn: 'root' })
export class JobApplicationService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/applications';

  getApplications(status?: string, search?: string): Observable<JobApplication[]> {
    let params = new HttpParams();
    if (status) params = params.set('status', status);
    if (search) params = params.set('search', search);
    return this.http.get<JobApplication[]>(this.apiUrl, { params });
  }

  createApplication(app: JobApplication): Observable<JobApplication> {
    return this.http.post<JobApplication>(this.apiUrl, app);
  }

  updateStatus(id: number, app: JobApplication): Observable<JobApplication> {
    return this.http.put<JobApplication>(`${this.apiUrl}/${id}`, app);
  }

  deleteApplication(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
