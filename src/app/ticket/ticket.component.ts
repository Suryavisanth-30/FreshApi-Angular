import { Component } from '@angular/core';
import { TicketService } from '../ticket.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ticket',
  templateUrl: './ticket.component.html',
  standalone:false,
  styleUrls: ['./ticket.component.css']
})
export class TicketComponent {
  email='';
  subject='';
  description='';

  constructor(private ticket:TicketService){}
 raise() {
  const ticketdata = {
    ticket: {
      email: this.email,   
      subject: this.subject,
      description: this.description,
      priority: 1,
      status: 2
    }
  };

  this.ticket.createTicket(ticketdata).subscribe({
   next: (response: any) => {
  console.log('Full response:', response);
  const ticketId = response.ticket?.id || response.id;
  this.email='';
  this.description='';
  this.subject='';
  alert('Ticket #' + ticketId + ' created successfully!');
},
    error: (err) => {
      console.log('ERROR:', JSON.stringify(err.error, null, 2));
      alert('Failed: ' + (err.error?.description || err.message));
    }
  });
}

}

