import { Component } from '@angular/core';

export interface Lesson {
  id: number;
  title: string;
  videoUrl: string;
  pdfUrl?: string; 
}

@Component({
  selector: 'app-course-detail',
  standalone: false,
  templateUrl: './course-detail.html',
  styleUrl: './course-detail.scss',
})
export class CourseDetail {
  course: any = {
    title: 'Advanced UI/UX Design',
    description: 'Master the art of creating stunning user interfaces and seamless user experiences using modern industry tools and methodologies.',
    level: 'Advanced',
    instructor: 'Jane Smith',
    lessons: [
      { id: 101, title: 'Introduction to Design Thinking', videoUrl: '#', pdfUrl: 'intro.pdf' },
      { id: 102, title: 'Color Theory & Typography', videoUrl: '#', pdfUrl: 'styles.pdf' },
      { id: 103, title: 'Prototyping in Figma', videoUrl: '#', pdfUrl: null },
      { id: 104, title: 'Usability Testing', videoUrl: '#', pdfUrl: 'testing-guide.pdf' }
    ]
  };

  completedLessons = new Set<number>();

  toggleComplete(lessonId: number): void {
    if (this.completedLessons.has(lessonId)) {
      this.completedLessons.delete(lessonId);
    } else {
      this.completedLessons.add(lessonId);
    }
  }

  isCompleted(lessonId: number): boolean {
    return this.completedLessons.has(lessonId);
  }

  get completionPercentage(): number {
    return (this.completedLessons.size / this.course.lessons.length) * 100;
  }

  ngOnInit(): void {}

}
