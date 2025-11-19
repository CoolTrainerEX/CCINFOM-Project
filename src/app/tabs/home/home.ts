import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { of } from 'rxjs';

import { Stats } from '../../stats/stats';
import { RunsList } from '../../runs/runs-list/runs-list';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  standalone: true,
  imports: [CommonModule, FormsModule, Stats, RunsList]
})
export class Home {
  userName = signal('User');
  stats = signal(of([] as any[])); 
  runsList = signal(of([] as any[])); 

  filterDate: string = '';
  filterRoute: string = '';
  filterDistance: string = '';
  
  filteredRuns: any[] = [];
  runs: any[] = [];

  newRun = {
    date: '',
    route: '',
    distance: 0,
    duration: 0,
    calories: 0,
    steps: 0,
    hr: 0
  };

  constructor() {
    this.runs = [
      { date: '2025-11-10', route: 'Park Loop', distance: 5, duration: 30, calories: 200, steps: 6000, hr: 120 },
      { date: '2025-11-09', route: 'City Trail', distance: 7, duration: 45, calories: 350, steps: 9000, hr: 130 }
    ];
    
    this.filteredRuns = [...this.runs];
    this.runsList.set(of(this.filteredRuns));
    this.stats.set(of([]));
  }

  applyFilters() {
    this.filteredRuns = this.runs.filter(run =>
      run.route.toLowerCase().includes(this.filterRoute.toLowerCase()) &&
      (this.filterDistance === '' || run.distance == this.filterDistance) &&
      (this.filterDate === '' || run.date.includes(this.filterDate))
    );
    
    this.runsList.set(of(this.filteredRuns));
  }

  clearFilters() {
    this.filterRoute = '';
    this.filterDistance = '';
    this.filteredRuns = [...this.runs];
    
    this.runsList.set(of(this.filteredRuns));
  }

  openAddRunModal() {
    console.log('Add Run modal opened');
  }

  addRun() {
    this.runs.push({ ...this.newRun });
    this.filteredRuns = [...this.runs];
    this.newRun = { date: '', route: '', distance: 0, duration: 0, calories: 0, steps: 0, hr: 0 };
    
    this.runsList.set(of(this.filteredRuns));
  }
}