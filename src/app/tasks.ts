import {Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Task} from './task';

@Injectable({
  providedIn: 'root',
})
export class Tasks {
  private readonly url = 'http://localhost:54841/todos';

  constructor(
    private http: HttpClient,
  ) {
  }

  public index(archived = false): Observable<Task[]> {
    // GET /todos?archived=false&_sort=id&_order=desc  (newest first)
    const params = new HttpParams()
      .set('archived', archived)
      .set('_sort', 'id')
      .set('_order', 'desc');
    return this.http.get<Task[]>(this.url, {params});
  }

  public post(task: Task): Observable<Task> {
    return this.http.post<Task>(this.url, task);
  }

  public put(task: Task): Observable<Task> {
    return this.http.put<Task>(`${this.url}/${task.id}`, task);
  }

  public delete(task: Task): Observable<any> {
    return this.http.delete(`${this.url}/${task.id}`);
  }
}
