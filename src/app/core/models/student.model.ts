export type StudentStatus = 'active' | 'inactive' | 'transferred';

export type Gender = 'male' | 'female' | 'other';

export interface Student {
  id: string;
  admissionNo: string;
  firstName: string;
  lastName: string;
  gender: Gender;
  dateOfBirth: string;
  classId: string;
  sectionId: string;
  rollNo: string;
  parentName: string;
  parentPhone: string;
  parentEmail: string;
  address: string;
  admissionDate: string;
  academicYearId: string;
  status: StudentStatus;
}

export interface StudentFilters {
  search: string;
  classId: string;
  sectionId: string;
  status: '' | StudentStatus;
}
