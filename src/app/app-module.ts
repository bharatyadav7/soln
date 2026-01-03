import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { CourseList } from './courses/course-list/course-list';
import { MyCourse } from './courses/my-course/my-course';
import { CourseDetail } from './courses/course-detail/course-detail';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    App,
    CourseList,
    MyCourse,
    CourseDetail
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
