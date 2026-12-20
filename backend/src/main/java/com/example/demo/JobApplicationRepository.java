package com.example.demo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface JobApplicationRepository extends JpaRepository<JobApplication, Long> {

    @Query("""
        SELECT j FROM JobApplication j
        WHERE (:status IS NULL OR j.status = :status)
          AND (:search IS NULL OR :search = '' OR
               LOWER(j.companyName) LIKE LOWER(CONCAT('%', :search, '%')) OR
               LOWER(j.roleTitle) LIKE LOWER(CONCAT('%', :search, '%')))
        ORDER BY j.appliedDate DESC, j.id DESC
        """)
    List<JobApplication> search(
        @Param("status") ApplicationStatus status,
        @Param("search") String search
    );
}
