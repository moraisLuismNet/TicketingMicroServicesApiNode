import { Entity, Column } from "typeorm";
import { BaseEntity } from "./BaseEntity";
import { UserRole } from "../enums";

@Entity("users")
export class User extends BaseEntity {
  @Column({ unique: true })
  username: string;

  @Column({ unique: true })
  email: string;

  @Column()
  passwordHash: string;

  @Column()
  fullName: string;

  @Column({
    type: "enum",
    enum: UserRole,
    default: UserRole.Customer,
  })
  role: UserRole;

  @Column({ default: true })
  isActive: boolean;
}
