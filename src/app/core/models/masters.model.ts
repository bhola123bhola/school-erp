export interface AcademicYear {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
}

export interface SchoolClass {
  id: string;
  name: string;
  numericOrder: number;
  isActive: boolean;
}

export interface Section {
  id: string;
  name: string;
  classId: string;
  capacity: number;
  isActive: boolean;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  classId: string;
  isActive: boolean;
}

export interface FeeHead {
  id: string;
  name: string;
  code: string;
  amount: number;
  frequency: 'monthly' | 'quarterly' | 'yearly' | 'one-time';
  isActive: boolean;
}

export type MasterTab = 'years' | 'classes' | 'sections' | 'subjects' | 'feeHeads';
