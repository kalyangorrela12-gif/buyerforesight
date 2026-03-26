import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  users: any[] = [];
  filteredUsers: any[] = [];
  searchText: string = '';
  sortDirection: boolean = true;

  constructor(private userService: UserService, private router: Router) {}

  ngOnInit(): void {
    this.userService.getUsers().subscribe(res => {
      this.users = res;
      this.filteredUsers = res;
    });
  }

  search() {
    const text = this.searchText.toLowerCase();

    this.filteredUsers = this.users.filter(user =>
      user.name.toLowerCase().includes(text) ||
      user.email.toLowerCase().includes(text)
    );
  }

  sortBy(field: string) {
    this.sortDirection = !this.sortDirection;

    this.filteredUsers.sort((a, b) => {
      const valA = field === 'company' ? a.company.name : a[field];
      const valB = field === 'company' ? b.company.name : b[field];

      return this.sortDirection
        ? valA.localeCompare(valB)
        : valB.localeCompare(valA);
    });
  }

  goToDetail(id: number) {
    this.router.navigate(['/user', id]);
  }
}