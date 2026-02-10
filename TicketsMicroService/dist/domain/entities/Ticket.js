"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Ticket = void 0;
const typeorm_1 = require("typeorm");
const BaseEntity_1 = require("./BaseEntity");
const enums_1 = require("../enums");
const TicketAttachment_1 = require("./TicketAttachment");
let Ticket = class Ticket extends BaseEntity_1.BaseEntity {
    title;
    description;
    priority;
    status;
    creatorId;
    assignedAgentId;
    attachments;
};
exports.Ticket = Ticket;
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Ticket.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)("text"),
    __metadata("design:type", String)
], Ticket.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: "enum",
        enum: enums_1.TicketPriority,
        default: enums_1.TicketPriority.Medium,
    }),
    __metadata("design:type", Number)
], Ticket.prototype, "priority", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: "enum",
        enum: enums_1.TicketStatus,
        default: enums_1.TicketStatus.Open,
    }),
    __metadata("design:type", Number)
], Ticket.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Ticket.prototype, "creatorId", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Number)
], Ticket.prototype, "assignedAgentId", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => TicketAttachment_1.TicketAttachment, (attachment) => attachment.ticket),
    __metadata("design:type", Array)
], Ticket.prototype, "attachments", void 0);
exports.Ticket = Ticket = __decorate([
    (0, typeorm_1.Entity)("tickets")
], Ticket);
//# sourceMappingURL=Ticket.js.map