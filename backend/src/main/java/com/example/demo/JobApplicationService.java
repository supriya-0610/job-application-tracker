package com.example.demo;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class JobApplicationService {

    private final JobApplicationRepository repository;

    public JobApplicationService(JobApplicationRepository repository) {
        this.repository = repository;
    }

    public List<JobApplication> getAll(ApplicationStatus status, String search) {
        return repository.search(status, search);
    }

    public JobApplication create(JobApplication application) {
        return repository.save(application);
    }

    public JobApplication update(Long id, JobApplication updated) {
        JobApplication existing = repository.findById(id)
            .orElseThrow(() -> new RuntimeException("Application not found: " + id));
        existing.setCompanyName(updated.getCompanyName());
        existing.setRoleTitle(updated.getRoleTitle());
        existing.setAppliedDate(updated.getAppliedDate());
        existing.setStatus(updated.getStatus());
        existing.setNotes(updated.getNotes());
        return repository.save(existing);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
