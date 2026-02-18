
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TicketService } from '../ticket.service';

@Component({
  selector: 'app-adminpage',
  standalone: false,
  templateUrl: './adminpage.component.html',
  styleUrls: ['./adminpage.component.css'],
})
export class AdminpageComponent implements OnInit {
  tickets: any[] = [];
  filtered: any[] = [];
  loading = true;
  search = '';

  constructor(private ticket: TicketService, private router: Router) {}

  ngOnInit() {
    this.loadTickets();
  }

  
  async loadTickets() {
  this.loading = true;
  
  this.ticket.getTickets(1, 50).subscribe({
    next: async (tickets) => {
      // ✅ Option 1: Skip contact fetch entirely (FASTEST - 1 API call)
      this.tickets = tickets.map((ticket: any) => ({
        ...ticket,
        requester_name: `User #${ticket.requester_id}`  // Simple fallback
      }));

   
      // ✅ GUARANTEE: ALL tickets immediately visible
      this.filtered = [...this.tickets];
      
      console.log('🎫 LOADED:', this.tickets.length, 'tickets - ALL visible');
      this.loading = false;
    },
    error: (err) => {
      console.error('❌ TICKET LOAD FAILED:', err);
      this.loading = false;
    }
  });
}


  // ✅ trackBy - FIXES *ngFor rendering performance
  trackByTicketId(index: number, ticket: any): number {
    return ticket.id || index;
  }

  onSearch() {
   
    setTimeout(() => {
      if (!this.search.trim()) {
        this.filtered = [...this.tickets];  // Show ALL
      } else {
        this.filtered = this.tickets.filter(t =>
          t.subject?.toLowerCase().includes(this.search.toLowerCase()) ||
          t.requester_name?.toLowerCase().includes(this.search.toLowerCase())
        );
      }
      console.log('🔍 Filtered to:', this.filtered.length);
    }, 0);
  }

  getPriority(priority: number): string {
    const labels: { [key: number]: string } = { 1: 'Low', 2: 'Medium', 3: 'High', 4: 'Urgent' };
    return labels[priority] || 'Unknown';
  }

  getStatus(status: number): string {
    const labels: { [key: number]: string } = { 2: 'Open', 3: 'Pending', 4: 'Resolved', 5: 'Closed' };
    return labels[status] || 'Unknown';
  }

  updatePriority(ticket: any, priority: number) {
    this.ticket.updateTicket(ticket.id, { priority }).subscribe({
      next: () => {
        ticket.priority = priority;
        
        this.filtered = [...this.filtered];
      },
      error: (err) => {
        console.error(err);
        alert('Failed to update priority');
      }
    });
  }

  deleteTicket(ticketId: number) {
    if (!confirm('Are you sure you want to delete this ticket?')) return;

    this.ticket.deleteTicket(ticketId).subscribe({
      next: () => {
        this.filtered = this.filtered.filter(t => t.id !== ticketId);
        this.tickets = this.tickets.filter(t => t.id !== ticketId);
      },
      error: (err) => {
        console.error(err);
        alert('Failed to delete ticket');
      }
    });
  }

  logout() {
    this.router.navigate(['/admin']);
  }
}
