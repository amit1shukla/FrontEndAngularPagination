
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { User, PageResponse } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl =
    `${environment.apiBaseUrl}/users`;

  getUsers(
    page: number,
    size: number,
    search: string,
    sortBy: string,
    direction: string
  ): Observable<PageResponse<User>> {

    const params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sortBy', sortBy)
      .set('direction', direction)
      .set('search', search.trim());

    return this.http.get<PageResponse<User>>(
      this.apiUrl,
      { params }
    );
  }
}
