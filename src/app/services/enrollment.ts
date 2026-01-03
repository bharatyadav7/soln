
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class EnrollmentService {
  private ENROLLED_KEY = 'edu_enrolled_ids';
  private PROGRESS_KEY = 'edu_lesson_progress';

  getEnrolledCourseIds(): number[] {
    const ids = localStorage.getItem(this.ENROLLED_KEY);
    return ids ? JSON.parse(ids) : [];
  }

  enroll(courseId: number): void {
    const ids = this.getEnrolledCourseIds();
    if (!ids.includes(courseId)) {
      ids.push(courseId);
      localStorage.setItem(this.ENROLLED_KEY, JSON.stringify(ids));
    }
  }

  getCompletedLessons(courseId: number): number[] {
    const data = localStorage.getItem(this.PROGRESS_KEY);
    const progressMap = data ? JSON.parse(data) : {};
    return progressMap[courseId] || [];
  }
}