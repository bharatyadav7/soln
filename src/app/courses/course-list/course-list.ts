import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';


export interface Course {
  id: number;
  title: string;
  instructor: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  videoUrl: string; 
}

@Component({
  selector: 'app-course-list',
  standalone: false,
  templateUrl: './course-list.html',
  styleUrl: './course-list.scss',
})
export class CourseList {

  courses = [
    { id: 1, title: 'Introduction to Web Dev', instructor: 'John Doe', level: 'Beginner', category: 'Development', videoUrl: 'https://www.youtube.com/embed/qz0aGYrrlhU', description: 'Master the fundamentals of building modern websites.', lessons: [{id: 101, title: 'HTML5'}, {id: 102, title: 'CSS3'}] },
    { id: 2, title: 'Advanced UI/UX Design', instructor: 'Jane Smith', level: 'Advanced', category: 'Design', videoUrl: 'https://www.youtube.com/embed/c9Wg6A_zE_8', description: 'Advanced strategies for prototyping.', lessons: [{id: 201, title: 'Hierarchy'}, {id: 202, title: 'Systems'}] },
    { id: 3, title: 'Mastering TypeScript', instructor: 'Mike Ross', level: 'Intermediate', category: 'Development', videoUrl: 'https://www.youtube.com/embed/gieEQFIfg74', description: 'Scale JS apps with types.', lessons: [{id: 301, title: 'Interfaces'}] },
    { id: 4, title: 'Marketing Essentials', instructor: 'Sarah Lee', level: 'Beginner', category: 'Marketing', videoUrl: 'https://www.youtube.com/embed/z6_S7-kFf_0', description: 'Foundations for digital success.', lessons: [{id: 401, title: 'SEO'}] },
    { id: 5, title: 'Data Science Basics', instructor: 'Dr. Alan', level: 'Beginner', category: 'Data Science', videoUrl: 'https://www.youtube.com/embed/ua-CiDNNj30', description: 'Intro to Python analysis.', lessons: [{id: 501, title: 'Pandas'}] },
    { id: 6, title: 'Project Management', instructor: 'Harvey S.', level: 'Intermediate', category: 'Business', videoUrl: 'https://www.youtube.com/embed/J7_w8nK7uQA', description: 'Agile and Scrum methodologies.', lessons: [{id: 601, title: 'Sprints'}] }
  ];

  filteredCourses: any[] = [];
  searchText: string = '';
  selectedLevel: string = '';
  courseId: number | null = null;
  currentCourse: any = null;
  lessonSearch: string = '';
  filteredLessons: any[] = [];
  completedLessons = new Set<number>();

  constructor(private sanitizer: DomSanitizer, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      this.courseId = idParam ? +idParam : null;

      if (this.courseId) {
        this.currentCourse = this.courses.find(c => c.id === this.courseId);
        if (this.currentCourse) {
          this.filteredLessons = [...this.currentCourse.lessons];
        }
      } else {
        this.currentCourse = null;
        this.applyMainFilters();
      }
    });
  }

  applyMainFilters(): void {
    const search = this.searchText.toLowerCase().trim();
    if (search.length < 3 && this.selectedLevel === '') {
      this.filteredCourses = [...this.courses];
      return;
    }
    this.filteredCourses = this.courses.filter(c => {
      const matchesSearch = search.length >= 3 ? (c.title.toLowerCase().includes(search) || c.instructor.toLowerCase().includes(search)) : true;
      const matchesLevel = this.selectedLevel === '' || c.level === this.selectedLevel;
      return matchesSearch && matchesLevel;
    });
  }

  filterLessons(): void {
    if (!this.currentCourse) return;
    const search = this.lessonSearch.toLowerCase().trim();
    this.filteredLessons = search.length < 3 
      ? [...this.currentCourse.lessons] 
      : this.currentCourse.lessons.filter((l: any) => l.title.toLowerCase().includes(search));
  }

  toggleComplete(lessonId: number): void {
    this.completedLessons.has(lessonId) ? this.completedLessons.delete(lessonId) : this.completedLessons.add(lessonId);
  }

  getSafeUrl(url: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

}
