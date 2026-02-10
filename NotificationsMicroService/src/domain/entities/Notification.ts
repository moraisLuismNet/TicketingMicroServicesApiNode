import { Entity, Column } from "typeorm";
import { BaseEntity } from "./BaseEntity";

@Entity("notifications")
export class Notification extends BaseEntity {
  @Column()
  userId: number;

  @Column()
  title: string;

  @Column("text")
  message: string;

  @Column({ default: false })
  isRead: boolean;

  @Column({ type: "timestamp", nullable: true })
  readAt: Date;

  @Column({ default: "Pending" })
  status: string;

  @Column({ type: "text", nullable: true })
  errorMessage: string;
}
