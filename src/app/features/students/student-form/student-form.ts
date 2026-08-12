import { Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MasterDataService } from '../../../core/services/master-data.service';
import { StudentDataService } from '../../../core/services/student-data.service';

@Component({
  selector: 'app-student-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './student-form.html',
  styleUrl: './student-form.scss',
})
export class StudentForm {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly students = inject(StudentDataService);
  readonly masters = inject(MasterDataService);

  readonly studentId = signal<string | null>(null);
  readonly isEdit = computed(() => !!this.studentId());
  readonly errorMessage = signal('');
  readonly sectionOptions = signal(
    this.masters.sections().filter((item) => item.isActive),
  );

  readonly form = this.fb.nonNullable.group({
    admissionNo: ['', Validators.required],
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    gender: this.fb.nonNullable.control<'male' | 'female' | 'other'>(
      'male',
      Validators.required,
    ),
    dateOfBirth: ['', Validators.required],
    classId: ['', Validators.required],
    sectionId: ['', Validators.required],
    rollNo: ['', Validators.required],
    parentName: ['', Validators.required],
    parentPhone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
    parentEmail: ['', [Validators.email]],
    address: [''],
    admissionDate: ['', Validators.required],
    academicYearId: [this.masters.activeYear()?.id ?? ''],
    status: this.fb.nonNullable.control<'active' | 'inactive' | 'transferred'>(
      'active',
      Validators.required,
    ),
  });

  constructor() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.studentId.set(id);
      const existing = this.students.getById(id);
      if (!existing) {
        this.errorMessage.set('Student not found.');
      } else {
        this.form.patchValue(existing);
        this.sectionOptions.set(this.masters.sectionsByClass(existing.classId));
      }
    } else {
      this.form.patchValue({
        admissionNo: this.students.nextAdmissionNo(),
        admissionDate: new Date().toISOString().slice(0, 10),
        academicYearId: this.masters.activeYear()?.id ?? '',
      });
    }

    this.form.controls.classId.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe((classId) => {
        const sections = this.masters.sectionsByClass(classId);
        this.sectionOptions.set(sections);
        const currentSection = this.form.controls.sectionId.value;
        if (!sections.some((item) => item.id === currentSection)) {
          this.form.controls.sectionId.setValue(sections[0]?.id ?? '');
        }
      });
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.errorMessage.set('Please fill all required fields correctly.');
      return;
    }

    const payload = this.form.getRawValue();
    this.students.save({
      ...payload,
      id: this.studentId() ?? undefined,
    });

    void this.router.navigate(['/app/students']);
  }
}
