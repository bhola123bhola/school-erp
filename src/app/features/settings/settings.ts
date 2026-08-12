import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  AcademicYear,
  FeeHead,
  MasterTab,
  SchoolClass,
  Section,
  Subject,
} from '../../core/models/masters.model';
import { MasterDataService } from '../../core/services/master-data.service';

@Component({
  selector: 'app-settings',
  imports: [ReactiveFormsModule],
  templateUrl: './settings.html',
  styleUrl: './settings.scss',
})
export class Settings {
  readonly tabs: { id: MasterTab; label: string }[] = [
    { id: 'years', label: 'Academic Years' },
    { id: 'classes', label: 'Classes' },
    { id: 'sections', label: 'Sections' },
    { id: 'subjects', label: 'Subjects' },
    { id: 'feeHeads', label: 'Fee Heads' },
  ];

  activeTab: MasterTab = 'years';
  editingId: string | null = null;
  message = '';

  readonly yearForm;
  readonly classForm;
  readonly sectionForm;
  readonly subjectForm;
  readonly feeHeadForm;

  constructor(
    private readonly fb: FormBuilder,
    readonly masters: MasterDataService,
  ) {
    this.yearForm = this.fb.nonNullable.group({
      name: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      isActive: [true],
    });

    this.classForm = this.fb.nonNullable.group({
      name: ['', Validators.required],
      numericOrder: [1, [Validators.required, Validators.min(1)]],
      isActive: [true],
    });

    this.sectionForm = this.fb.nonNullable.group({
      name: ['', Validators.required],
      classId: ['', Validators.required],
      capacity: [40, [Validators.required, Validators.min(1)]],
      isActive: [true],
    });

    this.subjectForm = this.fb.nonNullable.group({
      name: ['', Validators.required],
      code: ['', Validators.required],
      classId: ['', Validators.required],
      isActive: [true],
    });

    this.feeHeadForm = this.fb.nonNullable.group({
      name: ['', Validators.required],
      code: ['', Validators.required],
      amount: [0, [Validators.required, Validators.min(0)]],
      frequency: this.fb.nonNullable.control<'monthly' | 'quarterly' | 'yearly' | 'one-time'>(
        'monthly',
        Validators.required,
      ),
      isActive: [true],
    });
  }

  setTab(tab: MasterTab): void {
    this.activeTab = tab;
    this.cancelEdit();
    this.message = '';
  }

  // Years
  editYear(item: AcademicYear): void {
    this.editingId = item.id;
    this.yearForm.setValue({
      name: item.name,
      startDate: item.startDate,
      endDate: item.endDate,
      isActive: item.isActive,
    });
  }

  saveYear(): void {
    if (this.yearForm.invalid) {
      this.yearForm.markAllAsTouched();
      return;
    }
    this.masters.saveYear({ ...this.yearForm.getRawValue(), id: this.editingId ?? undefined });
    this.flash('Academic year saved.');
    this.cancelEdit();
  }

  deleteYear(id: string): void {
    if (confirm('Delete this academic year?')) {
      this.masters.deleteYear(id);
      this.flash('Academic year deleted.');
    }
  }

  // Classes
  editClass(item: SchoolClass): void {
    this.editingId = item.id;
    this.classForm.setValue({
      name: item.name,
      numericOrder: item.numericOrder,
      isActive: item.isActive,
    });
  }

  saveClass(): void {
    if (this.classForm.invalid) {
      this.classForm.markAllAsTouched();
      return;
    }
    this.masters.saveClass({ ...this.classForm.getRawValue(), id: this.editingId ?? undefined });
    this.flash('Class saved.');
    this.cancelEdit();
  }

  deleteClass(id: string): void {
    if (confirm('Delete this class? Related sections and subjects will also be removed.')) {
      this.masters.deleteClass(id);
      this.flash('Class deleted.');
    }
  }

  // Sections
  editSection(item: Section): void {
    this.editingId = item.id;
    this.sectionForm.setValue({
      name: item.name,
      classId: item.classId,
      capacity: item.capacity,
      isActive: item.isActive,
    });
  }

  saveSection(): void {
    if (this.sectionForm.invalid) {
      this.sectionForm.markAllAsTouched();
      return;
    }
    this.masters.saveSection({
      ...this.sectionForm.getRawValue(),
      id: this.editingId ?? undefined,
    });
    this.flash('Section saved.');
    this.cancelEdit();
  }

  deleteSection(id: string): void {
    if (confirm('Delete this section?')) {
      this.masters.deleteSection(id);
      this.flash('Section deleted.');
    }
  }

  // Subjects
  editSubject(item: Subject): void {
    this.editingId = item.id;
    this.subjectForm.setValue({
      name: item.name,
      code: item.code,
      classId: item.classId,
      isActive: item.isActive,
    });
  }

  saveSubject(): void {
    if (this.subjectForm.invalid) {
      this.subjectForm.markAllAsTouched();
      return;
    }
    this.masters.saveSubject({
      ...this.subjectForm.getRawValue(),
      id: this.editingId ?? undefined,
    });
    this.flash('Subject saved.');
    this.cancelEdit();
  }

  deleteSubject(id: string): void {
    if (confirm('Delete this subject?')) {
      this.masters.deleteSubject(id);
      this.flash('Subject deleted.');
    }
  }

  // Fee heads
  editFeeHead(item: FeeHead): void {
    this.editingId = item.id;
    this.feeHeadForm.setValue({
      name: item.name,
      code: item.code,
      amount: item.amount,
      frequency: item.frequency,
      isActive: item.isActive,
    });
  }

  saveFeeHead(): void {
    if (this.feeHeadForm.invalid) {
      this.feeHeadForm.markAllAsTouched();
      return;
    }
    this.masters.saveFeeHead({
      ...this.feeHeadForm.getRawValue(),
      id: this.editingId ?? undefined,
    });
    this.flash('Fee head saved.');
    this.cancelEdit();
  }

  deleteFeeHead(id: string): void {
    if (confirm('Delete this fee head?')) {
      this.masters.deleteFeeHead(id);
      this.flash('Fee head deleted.');
    }
  }

  resetMasters(): void {
    if (confirm('Reset all master data to sample values?')) {
      this.masters.resetToSeed();
      this.cancelEdit();
      this.flash('Master data reset to sample values.');
    }
  }

  cancelEdit(): void {
    this.editingId = null;
    this.yearForm.reset({ name: '', startDate: '', endDate: '', isActive: true });
    this.classForm.reset({ name: '', numericOrder: 1, isActive: true });
    this.sectionForm.reset({ name: '', classId: '', capacity: 40, isActive: true });
    this.subjectForm.reset({ name: '', code: '', classId: '', isActive: true });
    this.feeHeadForm.reset({
      name: '',
      code: '',
      amount: 0,
      frequency: 'monthly',
      isActive: true,
    });
  }

  private flash(text: string): void {
    this.message = text;
  }
}
