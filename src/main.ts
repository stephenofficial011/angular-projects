import 'zone.js';
import { Component, ApplicationConfig } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { Routes } from '@angular/router';
import { welcomeComponent } from './welcome';
import { AppComponent } from './appcomponent';
import { appConfig } from './appconfig';

@Component({
  selector: 'app-root',
  template: `
    <!-- <h1>Hello from {{ name }}!</h1> -->
    <a target="_blank" href="https://angular.dev/overview">
      Learn more about Angular
    </a>
  `,
})
export class App {}

bootstrapApplication(AppComponent, appConfig);
