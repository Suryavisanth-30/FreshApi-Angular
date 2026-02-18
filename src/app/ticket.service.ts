import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TicketService {
  domain = 'your domain here'; // e.g. 'mycompany.zendesk.com'  
  key = 'your key here';

  constructor(private http: HttpClient) {}

  private getAuthHeaders(contentType = false) {
    const authString = btoa(this.key + ':X');
    let headers = new HttpHeaders({ 'Authorization': 'Basic ' + authString });
    if (contentType) {
      headers = headers.append('Content-Type', 'application/json');
    }
    return headers;
  }

  getTickets(page: number = 1, perPage: number = 30): Observable<any[]> {
    const headers = this.getAuthHeaders();
    const params = { page: page.toString(), per_page: perPage.toString() };
    return this.http.get<any[]>(`https://${this.domain}/api/v2/tickets`, { headers, params });
  }

  getContact(contactId: number): Observable<any> {
    const headers = this.getAuthHeaders();
    return this.http.get<any>(`https://${this.domain}/api/v2/contacts/${contactId}`, { headers });
  }

  searchTickets(query: string): Observable<any> {
    const headers = this.getAuthHeaders();
    const params = { 'query': `"${query}"` };
    return this.http.get<any>(`https://${this.domain}/api/v2/search/tickets`, { headers, params });
  }

  createTicket(ticket: any): Observable<any> {
    const headers = this.getAuthHeaders(true);
    return this.http.post(`https://${this.domain}/api/v2/tickets`, ticket, { headers });
  }
  updateTicket(ticketId: number, data: any): Observable<any> {
  const headers = this.getAuthHeaders(true);
  return this.http.put(
    `https://${this.domain}/api/v2/tickets/${ticketId}`,
    data,
    { headers }
  );
}
replyToTicket(ticketId: number, body: string): Observable<any> {
  const headers = this.getAuthHeaders(true);
  return this.http.post(
    `https://${this.domain}/api/v2/tickets/${ticketId}/reply`,
    { body },
    { headers }
  );
}

updateTicketDetails(ticketId: number, data: any): Observable<any> {
  const headers = this.getAuthHeaders(true);
  return this.http.put(
    `https://${this.domain}/api/v2/tickets/${ticketId}`,
    data,
    { headers }
  );
}


deleteTicket(ticketId: number): Observable<any> {
  const headers = this.getAuthHeaders();
  return this.http.delete(
    `https://${this.domain}/api/v2/tickets/${ticketId}`,
    { headers }
  );
}

}
