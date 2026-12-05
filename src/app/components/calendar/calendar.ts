import { Component } from '@angular/core';

@Component({
  selector: 'app-calendar',
  imports: [],
  templateUrl: './calendar.html',
  styleUrl: './calendar.css',
})
export class Calendar { 
  
  DaysOfTheWeek: string[] = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  date: Date = new Date();
  year: number = this.date.getFullYear();
  month: number = this.date.getMonth();
  totalDays: number = new Date(this.year, this.month + 1, 0).getDate();
  firstDayOfTheMonth: number = new Date(this.year, this.month, 1).getDay();
  days: (number | null) [] = [];

  constructor() {
    for (let i = 0; i < this.firstDayOfTheMonth; i++) {
      this.days.push(null);
    }

    for (let day = 1; day <= this.totalDays; day++) {
      this.days.push(day);
    }
  }
}
