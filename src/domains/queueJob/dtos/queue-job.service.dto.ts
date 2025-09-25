export interface TicketNotificationJobData {
  ticketId: string;
  message: string;
  type: 'email' | 'push' | 'sms';
}
export interface TicketSlaJobData {
  ticketId: string;
}
