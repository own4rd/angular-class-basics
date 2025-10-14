import { NgModule } from '@angular/core';
import { App } from './app';
import { HeaderComponent } from './header/header.component';
import { User } from './user/user';
import { BrowserModule } from '@angular/platform-browser';
import { SharedModule } from './shared/shared.module';
import { TasksModule } from './tasks/tasks.module';

@NgModule({
  declarations: [App, HeaderComponent, User], // No Standalone Components in declarations
  bootstrap: [App],
  imports: [BrowserModule, SharedModule, TasksModule], // Standalone Components in imports -> Auto import of DatePipe
})
export class AppModule {}
