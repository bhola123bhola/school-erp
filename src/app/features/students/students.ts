import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { StudentFilters, StudentStatus } from '../../core/models/student.model';
import { MasterDataService } from '../../core/services/master-data.service';
import { StudentDataService } from '../../core/services/student-data.service';

@Component({
  selector: 'app-students',
  imports: [FormsModule, RouterLink],
  templateUrl: './students.html',
  styleUrl: './students.scss',
})
export class Students {
  readonly filters = signal<StudentFilters>({
    search: '',
    classId: '',
    sectionId: '',
    status: '',
  });

  readonly filteredStudents = computed(() => this.students.filtered(this.filters()));

  readonly sectionOptions = computed(() => {
    const classId = this.filters().classId;
    if (!classId) {
      return this.masters.sections().filter((item) => item.isActive);
    }
    return this.masters.sectionsByClass(classId);
  });

  constructor(
    readonly students: StudentDataService,
    readonly masters: MasterDataService,
  ) {}

  updateFilter<K extends keyof StudentFilters>(key: K, value: StudentFilters[K]): void {
    this.filters.update((current) => {
      const next = { ...current, [key]: value };
      if (key === 'classId') {
        next.sectionId = '';
      }
      return next;
    });
  }

  clearFilters(): void {
    this.filters.set({ search: '', classId: '', sectionId: '', status: '' });
  }

  deleteStudent(id: string, name: string): void {
    if (confirm(`Delete student "${name}"?`)) {
      this.students.delete(id);
    }
  }

  statusLabel(status: StudentStatus): string {
    return status.charAt(0).toUpperCase() + status.slice(1);
  }

  resetSample(): void {
    if (confirm('Reset students to sample data?')) {
      this.students.resetToSeed();
    }
  }
}
