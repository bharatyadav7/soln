import { Component } from '@angular/core';
import { EnrollmentService } from '../../services/enrollment';

@Component({
  selector: 'app-my-course',
  standalone: false,
  templateUrl: './my-course.html',
  styleUrl: './my-course.scss',
})
export class MyCourse {

  enrolledCourses: any[] = [];
  
  allCourses = [
    { id: 1, title: 'Introduction to Web Dev', instructor: 'John Doe', totalLessons: 10 },
    { id: 2, title: 'Advanced UI/UX Design', instructor: 'Jane Smith', totalLessons: 12 },
  ];

  constructor(private enrollService: EnrollmentService) {}

  ngOnInit(): void {
    const enrolledIds = this.enrollService.getEnrolledCourseIds();
    
    this.enrolledCourses = this.allCourses
      .filter(c => enrolledIds.includes(c.id))
      .map(course => {
        const completedCount = this.enrollService.getCompletedLessons(course.id).length;
        const percent = (completedCount / course.totalLessons) * 100;
        return { ...course, progress: percent, completedCount };
      });
  }

}
