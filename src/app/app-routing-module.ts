import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CourseList } from './courses/course-list/course-list';
import { MyCourse } from './courses/my-course/my-course';
import { CourseDetail } from './courses/course-detail/course-detail';

const routes: Routes = [
  { path: 'courses', component: CourseList },
  { path: 'my-course', component: MyCourse },
  { path: '', redirectTo: '/courses', pathMatch: 'full' },
  { path: 'course-details/:id', component: CourseDetail },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
