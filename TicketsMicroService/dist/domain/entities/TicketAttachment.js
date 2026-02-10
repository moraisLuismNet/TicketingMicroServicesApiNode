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
exports.TicketAttachment = void 0;
const typeorm_1 = require("typeorm");
const BaseEntity_1 = require("./BaseEntity");
const Ticket_1 = require("./Ticket");
let TicketAttachment = class TicketAttachment extends BaseEntity_1.BaseEntity {
    fileName;
    filePath;
    contentType;
    size;
    ticketId;
    ticket;
    uploaderId;
};
exports.TicketAttachment = TicketAttachment;
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], TicketAttachment.prototype, "fileName", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], TicketAttachment.prototype, "filePath", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], TicketAttachment.prototype, "contentType", void 0);
__decorate([
    (0, typeorm_1.Column)("bigint"),
    __metadata("design:type", Number)
], TicketAttachment.prototype, "size", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], TicketAttachment.prototype, "ticketId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Ticket_1.Ticket, (ticket) => ticket.attachments),
    __metadata("design:type", Ticket_1.Ticket)
], TicketAttachment.prototype, "ticket", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], TicketAttachment.prototype, "uploaderId", void 0);
exports.TicketAttachment = TicketAttachment = __decorate([
    (0, typeorm_1.Entity)("ticket_attachments")
], TicketAttachment);
//# sourceMappingURL=TicketAttachment.js.map