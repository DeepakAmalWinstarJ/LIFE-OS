package com.lifeos.service;

import com.lifeos.entity.EditingTracker;
import com.lifeos.repository.EditingTrackerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class EditingService {

    private final EditingTrackerRepository editingTrackerRepository;

    public EditingTracker getEditingForDate(LocalDate date) {
        return editingTrackerRepository.findByLogDate(date)
                .orElseGet(() -> editingTrackerRepository.save(EditingTracker.builder()
                        .logDate(date)
                        .session1Minutes(0)
                        .session2Minutes(0)
                        .completedProjects(0)
                        .build()));
    }

    public List<EditingTracker> getHistory(LocalDate startDate, LocalDate endDate) {
        return editingTrackerRepository.findByLogDateBetweenOrderByLogDateAsc(startDate, endDate);
    }

    @Transactional
    public EditingTracker saveEditing(EditingTracker editingTracker) {
        if (editingTracker.getLogDate() == null) editingTracker.setLogDate(LocalDate.now());
        EditingTracker existing = editingTrackerRepository.findByLogDate(editingTracker.getLogDate()).orElse(null);
        if (existing != null) {
            existing.setSession1Minutes(editingTracker.getSession1Minutes());
            existing.setSession2Minutes(editingTracker.getSession2Minutes());
            existing.setCompletedProjects(editingTracker.getCompletedProjects());
            existing.setProjectNotes(editingTracker.getProjectNotes());
            return editingTrackerRepository.save(existing);
        }
        return editingTrackerRepository.save(editingTracker);
    }
}
