import { Injectable, computed, inject, signal } from '@angular/core';
import { Student, StudentFilters, StudentStatus } from '../models/student.model';
import { MasterDataService } from './master-data.service';

const STORAGE_KEY = 'school_erp_students';

@Injectable({ providedIn: 'root' })
export class StudentDataService {
  private readonly masters = inject(MasterDataService);
  private readonly studentsSignal = signal<Student[]>(this.load());

  readonly students = this.studentsSignal.asReadonly();
  readonly totalActive = computed(
    () => this.studentsSignal().filter((s) => s.status === 'active').length,
  );

  getById(id: string): Student | undefined {
    return this.studentsSignal().find((item) => item.id === id);
  }

  filtered(filters: StudentFilters): Student[] {
    const search = filters.search.trim().toLowerCase();

    return this.studentsSignal()
      .filter((student) => {
        const matchesSearch =
          !search ||
          student.firstName.toLowerCase().includes(search) ||
          student.lastName.toLowerCase().includes(search) ||
          student.admissionNo.toLowerCase().includes(search) ||
          student.parentPhone.includes(search) ||
          student.rollNo.toLowerCase().includes(search);

        const matchesClass = !filters.classId || student.classId === filters.classId;
        const matchesSection =
          !filters.sectionId || student.sectionId === filters.sectionId;
        const matchesStatus = !filters.status || student.status === filters.status;

        return matchesSearch && matchesClass && matchesSection && matchesStatus;
      })
      .sort((a, b) => a.admissionNo.localeCompare(b.admissionNo));
  }

  save(payload: Omit<Student, 'id'> & { id?: string }): Student {
    const current = [...this.studentsSignal()];

    if (payload.id) {
      const index = current.findIndex((item) => item.id === payload.id);
      if (index >= 0) {
        const updated: Student = { ...current[index], ...payload, id: payload.id };
        current[index] = updated;
        this.persist(current);
        return updated;
      }
    }

    const created: Student = {
      ...payload,
      id: crypto.randomUUID(),
    };
    current.push(created);
    this.persist(current);
    return created;
  }

  delete(id: string): void {
    this.persist(this.studentsSignal().filter((item) => item.id !== id));
  }

  nextAdmissionNo(): string {
    const year = new Date().getFullYear();
    const seq = String(this.studentsSignal().length + 1).padStart(4, '0');
    return `ADM${year}${seq}`;
  }

  resetToSeed(): void {
    const seed = this.seed();
    this.persist(seed);
  }

  private persist(items: Student[]): void {
    this.studentsSignal.set(items);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  private load(): Student[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw) as Student[];
      }
    } catch {
      // fall through
    }
    const seed = this.seed();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    return seed;
  }

  private seed(): Student[] {
    const classes = this.masters.classes().filter((item) => item.isActive);
    const sections = this.masters.sections().filter((item) => item.isActive);
    const yearId = this.masters.activeYear()?.id ?? '';

    if (!classes.length || !sections.length) {
      return [];
    }

    const pickSection = (classId: string) =>
      sections.find((item) => item.classId === classId) ?? sections[0];

    const samples: Array<Omit<Student, 'id'>> = [
      {
        admissionNo: `ADM${new Date().getFullYear()}0001`,
        firstName: 'Aarav',
        lastName: 'Sharma',
        gender: 'male',
        dateOfBirth: '2016-05-12',
        classId: classes[0].id,
        sectionId: pickSection(classes[0].id).id,
        rollNo: '1',
        parentName: 'Rakesh Sharma',
        parentPhone: '9876543210',
        parentEmail: 'rakesh.sharma@email.com',
        address: '12, Green Park, Indore',
        admissionDate: '2025-04-05',
        academicYearId: yearId,
        status: 'active',
      },
      {
        admissionNo: `ADM${new Date().getFullYear()}0002`,
        firstName: 'Ananya',
        lastName: 'Verma',
        gender: 'female',
        dateOfBirth: '2016-08-21',
        classId: classes[0].id,
        sectionId: pickSection(classes[0].id).id,
        rollNo: '2',
        parentName: 'Neha Verma',
        parentPhone: '9876501234',
        parentEmail: 'neha.verma@email.com',
        address: '45, Civil Lines, Indore',
        admissionDate: '2025-04-06',
        academicYearId: yearId,
        status: 'active',
      },
      {
        admissionNo: `ADM${new Date().getFullYear()}0003`,
        firstName: 'Kabir',
        lastName: 'Patel',
        gender: 'male',
        dateOfBirth: '2015-02-03',
        classId: classes[1]?.id ?? classes[0].id,
        sectionId: pickSection(classes[1]?.id ?? classes[0].id).id,
        rollNo: '5',
        parentName: 'Amit Patel',
        parentPhone: '9988776655',
        parentEmail: 'amit.patel@email.com',
        address: '88, Scheme 54, Indore',
        admissionDate: '2025-04-08',
        academicYearId: yearId,
        status: 'active',
      },
      {
        admissionNo: `ADM${new Date().getFullYear()}0004`,
        firstName: 'Myra',
        lastName: 'Singh',
        gender: 'female',
        dateOfBirth: '2014-11-17',
        classId: classes[2]?.id ?? classes[0].id,
        sectionId: pickSection(classes[2]?.id ?? classes[0].id).id,
        rollNo: '8',
        parentName: 'Priya Singh',
        parentPhone: '9123456780',
        parentEmail: 'priya.singh@email.com',
        address: '21, Vijay Nagar, Indore',
        admissionDate: '2024-04-10',
        academicYearId: yearId,
        status: 'inactive' as StudentStatus,
      },
    ];

    return samples.map((item) => ({ ...item, id: crypto.randomUUID() }));
  }
}
