import { Entity, Column } from "typeorm";
import { BaseEntity } from "./BaseEntity";

@Entity("audit_logs")
export class AuditLog extends BaseEntity {
  @Column()
  entityName: string;

  @Column()
  action: string;

  @Column()
  recordId: number;

  @Column("text")
  oldValues: string;

  @Column("text")
  newValues: string;

  @Column()
  userId: number;
}
