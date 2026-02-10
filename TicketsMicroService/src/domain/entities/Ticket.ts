import { Entity, Column, OneToMany } from "typeorm";
import { BaseEntity } from "./BaseEntity";
import { TicketPriority, TicketStatus } from "../enums";
import { TicketAttachment } from "./TicketAttachment";

@Entity("tickets")
export class Ticket extends BaseEntity {
  @Column()
  title: string;

  @Column("text")
  description: string;

  @Column({
    type: "enum",
    enum: TicketPriority,
    default: TicketPriority.Medium,
  })
  priority: TicketPriority;

  @Column({
    type: "enum",
    enum: TicketStatus,
    default: TicketStatus.Open,
  })
  status: TicketStatus;

  @Column()
  creatorId: number;

  @Column({ nullable: true })
  assignedAgentId: number;

  @OneToMany(() => TicketAttachment, (attachment: TicketAttachment) => attachment.ticket)
  attachments: TicketAttachment[];
}
