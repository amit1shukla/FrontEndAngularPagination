
import {
  Component,
  OnInit,
  inject
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';

import { UserService } from '../../core/services/user.service';

import {
  User,
  PageResponse
} from '../../core/models/user.model';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent implements OnInit {

  private userService = inject(UserService);

  // User list
  users: User[] = [];

  // Pagination variables
  currentPage = 0;
  pageSize = 10;

  totalElements = 0;
  totalPages = 0;

  // Search variables
  search = '';

  // Sorting variables
  sortBy = 'id';
  direction = 'DESC';

  // Loading and error handling
  loading = false;
  errorMessage = '';

  // Page size dropdown options
  readonly pageSizes = [10, 20, 50, 100];

  // Initialize component
  ngOnInit(): void {
    this.loadUsers();
  }

  // Load users from Spring Boot API
  loadUsers(): void {

    this.loading = true;
    this.errorMessage = '';

    this.userService.getUsers(
      this.currentPage,
      this.pageSize,
      this.search,
      this.sortBy,
      this.direction
    )
    .pipe(
      finalize(() => {
        this.loading = false;
      })
    )
    .subscribe({

      next: (response: PageResponse<User>) => {

        this.users = response.content;

        this.currentPage = response.pageNumber;
        this.pageSize = response.pageSize;

        this.totalElements = response.totalElements;
        this.totalPages = response.totalPages;

      },

      error: (error) => {

        console.error('API Error:', error);

        this.users = [];

        this.errorMessage =
          error.error?.message ||
          'Unable to load users. Please check backend API.';

      }

    });
  }

  // Search while typing
  onSearchChange(value: string): void {

    this.search = value;
    this.currentPage = 0;

    this.loadUsers();
  }

  // Search button functionality
  searchUsers(): void {

    this.currentPage = 0;
    this.loadUsers();
  }

  // Navigate to next page
  nextPage(): void {

    if (this.currentPage < this.totalPages - 1) {

      this.currentPage++;
      this.loadUsers();

    }
  }

  // Navigate to previous page
  previousPage(): void {

    if (this.currentPage > 0) {

      this.currentPage--;
      this.loadUsers();

    }
  }

  // Change page size
  changePageSize(size: number): void {

    this.pageSize = Number(size);
    this.currentPage = 0;

    this.loadUsers();
  }

  // Sorting functionality
  changeSorting(field: string): void {

    if (this.sortBy === field) {

      this.direction =
        this.direction === 'ASC' ? 'DESC' : 'ASC';

    } else {

      this.sortBy = field;
      this.direction = 'ASC';

    }

    this.currentPage = 0;
    this.loadUsers();
  }

  // Display sorting arrow
  sortIndicator(field: string): string {

    if (this.sortBy !== field) {
      return '';
    }

    return this.direction === 'ASC' ? ' ▲' : ' ▼';
  }

  // Track table rows using unique user ID
  trackByUserId(index: number, user: User): number {

    return user.id;
  }

  // Calculate starting record
  get startRecord(): number {

    return this.totalElements === 0
      ? 0
      : this.currentPage * this.pageSize + 1;
  }

  // Calculate ending record
  get endRecord(): number {

    return Math.min(
      (this.currentPage + 1) * this.pageSize,
      this.totalElements
    );
  }

}
