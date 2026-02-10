import { Entity, Column, ManyToOne } from "typeorm";
import { BaseEntity } from "./BaseEntity";
import { Ticket } from "./Ticket";

@Entity("ticket_attachments")
export class TicketAttachment extends BaseEntity {
  @Column()
  fileName: string;

  @Column()
  filePath: string;

  @Column()
  contentType: string;

  @Column("bigint")
  size: number;

  @Column()
  ticketId: number;

  @ManyToOne(() => Ticket, (ticket) => ticket.attachments)
  ticket: Ticket;

  @Column()
  uploaderId: number;
}
