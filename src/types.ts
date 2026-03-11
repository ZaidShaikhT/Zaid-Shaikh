export type Screen = 'LOGIN' | 'OTP' | 'DASHBOARD' | 'ADD_STUDENT' | 'ATTENDANCE' | 'GRADING' | 'SUCCESS';

export type Standard = '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12';
export type Stream = 'Science' | 'Commerce' | 'Arts';

export interface Student {
  id: string;
  name: string;
  standard: Standard;
  stream?: Stream;
  subjects: string[];
}

export interface AttendanceRecord {
  studentId: string;
  status: 'Present' | 'Absent' | 'Late';
}

export interface GradeRecord {
  studentId: string;
  subject: string;
  marks: number;
}
