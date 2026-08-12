import { Injectable, computed, signal } from '@angular/core';
import {
  AcademicYear,
  FeeHead,
  SchoolClass,
  Section,
  Subject,
} from '../models/masters.model';

interface MasterStore {
  years: AcademicYear[];
  classes: SchoolClass[];
  sections: Section[];
  subjects: Subject[];
  feeHeads: FeeHead[];
}

const STORAGE_KEY = 'school_erp_masters';

@Injectable({ providedIn: 'root' })
export class MasterDataService {
  private readonly store = signal<MasterStore>(this.load());

  readonly years = computed(() => this.store().years);
  readonly classes = computed(() => this.store().classes);
  readonly sections = computed(() => this.store().sections);
  readonly subjects = computed(() => this.store().subjects);
  readonly feeHeads = computed(() => this.store().feeHeads);

  readonly activeYear = computed(
    () => this.years().find((year) => year.isActive) ?? null,
  );

  className(classId: string): string {
    return this.classes().find((item) => item.id === classId)?.name ?? '—';
  }

  sectionName(sectionId: string): string {
    return this.sections().find((item) => item.id === sectionId)?.name ?? '—';
  }

  sectionsByClass(classId: string) {
    return this.sections().filter((item) => item.classId === classId && item.isActive);
  }

  // Academic years
  saveYear(payload: Omit<AcademicYear, 'id'> & { id?: string }): void {
    this.update('years', (items) => {
      const next = [...items];
      if (payload.isActive) {
        next.forEach((item) => (item.isActive = false));
      }

      if (payload.id) {
        const index = next.findIndex((item) => item.id === payload.id);
        if (index >= 0) {
          next[index] = { ...next[index], ...payload, id: payload.id };
          return next;
        }
      }

      next.push({
        id: this.id(),
        name: payload.name,
        startDate: payload.startDate,
        endDate: payload.endDate,
        isActive: payload.isActive,
      });
      return next;
    });
  }

  deleteYear(id: string): void {
    this.update('years', (items) => items.filter((item) => item.id !== id));
  }

  // Classes
  saveClass(payload: Omit<SchoolClass, 'id'> & { id?: string }): void {
    this.update('classes', (items) => this.upsert(items, payload));
  }

  deleteClass(id: string): void {
    this.update('classes', (items) => items.filter((item) => item.id !== id));
    this.update('sections', (items) => items.filter((item) => item.classId !== id));
    this.update('subjects', (items) => items.filter((item) => item.classId !== id));
  }

  // Sections
  saveSection(payload: Omit<Section, 'id'> & { id?: string }): void {
    this.update('sections', (items) => this.upsert(items, payload));
  }

  deleteSection(id: string): void {
    this.update('sections', (items) => items.filter((item) => item.id !== id));
  }

  // Subjects
  saveSubject(payload: Omit<Subject, 'id'> & { id?: string }): void {
    this.update('subjects', (items) => this.upsert(items, payload));
  }

  deleteSubject(id: string): void {
    this.update('subjects', (items) => items.filter((item) => item.id !== id));
  }

  // Fee heads
  saveFeeHead(payload: Omit<FeeHead, 'id'> & { id?: string }): void {
    this.update('feeHeads', (items) => this.upsert(items, payload));
  }

  deleteFeeHead(id: string): void {
    this.update('feeHeads', (items) => items.filter((item) => item.id !== id));
  }

  resetToSeed(): void {
    const seed = this.seed();
    this.store.set(seed);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
  }

  private upsert<T extends { id: string }>(
    items: T[],
    payload: Omit<T, 'id'> & { id?: string },
  ): T[] {
    const next = [...items];
    if (payload.id) {
      const index = next.findIndex((item) => item.id === payload.id);
      if (index >= 0) {
        next[index] = { ...next[index], ...payload, id: payload.id } as T;
        return next;
      }
    }

    next.push({ ...(payload as T), id: this.id() });
    return next;
  }

  private update<K extends keyof MasterStore>(
    key: K,
    mutator: (items: MasterStore[K]) => MasterStore[K],
  ): void {
    const current = this.store();
    const next = {
      ...current,
      [key]: mutator([...current[key]] as MasterStore[K]),
    };
    this.store.set(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  private load(): MasterStore {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw) as MasterStore;
      }
    } catch {
      // fall through to seed
    }
    const seed = this.seed();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    return seed;
  }

  private seed(): MasterStore {
    const class1 = this.id();
    const class2 = this.id();
    const class3 = this.id();

    return {
      years: [
        {
          id: this.id(),
          name: '2025-26',
          startDate: '2025-04-01',
          endDate: '2026-03-31',
          isActive: true,
        },
        {
          id: this.id(),
          name: '2024-25',
          startDate: '2024-04-01',
          endDate: '2025-03-31',
          isActive: false,
        },
      ],
      classes: [
        { id: class1, name: 'Class 1', numericOrder: 1, isActive: true },
        { id: class2, name: 'Class 2', numericOrder: 2, isActive: true },
        { id: class3, name: 'Class 3', numericOrder: 3, isActive: true },
      ],
      sections: [
        { id: this.id(), name: 'A', classId: class1, capacity: 40, isActive: true },
        { id: this.id(), name: 'B', classId: class1, capacity: 40, isActive: true },
        { id: this.id(), name: 'A', classId: class2, capacity: 42, isActive: true },
        { id: this.id(), name: 'A', classId: class3, capacity: 45, isActive: true },
      ],
      subjects: [
        {
          id: this.id(),
          name: 'English',
          code: 'ENG',
          classId: class1,
          isActive: true,
        },
        {
          id: this.id(),
          name: 'Mathematics',
          code: 'MATH',
          classId: class1,
          isActive: true,
        },
        {
          id: this.id(),
          name: 'Hindi',
          code: 'HIN',
          classId: class2,
          isActive: true,
        },
        {
          id: this.id(),
          name: 'Science',
          code: 'SCI',
          classId: class3,
          isActive: true,
        },
      ],
      feeHeads: [
        {
          id: this.id(),
          name: 'Tuition Fee',
          code: 'TUITION',
          amount: 2500,
          frequency: 'monthly',
          isActive: true,
        },
        {
          id: this.id(),
          name: 'Admission Fee',
          code: 'ADM',
          amount: 5000,
          frequency: 'one-time',
          isActive: true,
        },
        {
          id: this.id(),
          name: 'Transport Fee',
          code: 'TRANS',
          amount: 1200,
          frequency: 'monthly',
          isActive: true,
        },
      ],
    };
  }

  private id(): string {
    return crypto.randomUUID();
  }
}
