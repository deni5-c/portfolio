import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { CommissionForm } from '../models/portfolio.model';

@Injectable({ providedIn: 'root' })
export class ContactService {
  sendCommission(form: CommissionForm): Observable<{ success: boolean; message: string }> {
    return of({
      success: true,
      message: 'Your request has been received! I will get back to you within 24 hours.'
    }).pipe(delay(1800));
  }
}
