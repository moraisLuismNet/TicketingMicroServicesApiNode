"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TicketService = void 0;
const data_source_1 = require("../../infrastructure/database/data-source");
const Ticket_1 = require("../../domain/entities/Ticket");
const TicketAttachment_1 = require("../../domain/entities/TicketAttachment");
const enums_1 = require("../../domain/enums");
const CloudinaryService_1 = require("../../infrastructure/services/CloudinaryService");
class TicketService {
    get ticketRepository() {
        return data_source_1.AppDataSource.getRepository(Ticket_1.Ticket);
    }
    cloudinaryService = new CloudinaryService_1.CloudinaryService();
    async createTicket(request, userId, authHeader) {
        const ticket = this.ticketRepository.create({
            ...request,
            creatorId: userId,
            status: enums_1.TicketStatus.Open,
        });
        const savedTicket = await this.ticketRepository.save(ticket);
        // Audit Log
        await this.triggerAuditLog(userId, "CREATE", "Ticket", savedTicket.id, null, savedTicket, authHeader);
        // 1. Notify creator
        await this.triggerNotification(userId, "New Ticket Created", `Your ticket "${savedTicket.title}" has been created successfully.`, authHeader);
        // 2. Notify all agents and admins
        if (authHeader) {
            try {
                const usersResponse = await fetch("http://localhost:5001/api/users", {
                    headers: { "Authorization": authHeader }
                });
                if (usersResponse.ok) {
                    const users = await usersResponse.json();
                    const staff = users.filter(u => u.role === 1 || u.role === 2); // Agent = 1, Admin = 2
                    for (const s of staff) {
                        await this.triggerNotification(s.id, "New Ticket in System", `A new ticket "${savedTicket.title}" has been created by a customer.`, authHeader);
                    }
                }
            }
            catch (error) {
                console.error("Failed to fetch staff for notifications:", error);
            }
        }
        return savedTicket;
    }
    async triggerNotification(userId, title, message, authHeader) {
        try {
            await fetch("http://localhost:5004/api/notifications", {
                method: "POST",
                headers: {
                    "Accept": "application/json",
                    "Content-Type": "application/json",
                    "Authorization": authHeader || ""
                },
                body: JSON.stringify({ userId, title, message })
            });
        }
        catch (error) {
            console.error(`Failed to trigger notification for user ${userId}:`, error);
        }
    }
    async triggerAuditLog(userId, action, entityName, recordId, oldValues, newValues, authHeader) {
        try {
            await fetch("http://localhost:5003/api/audit-logs", {
                method: "POST",
                headers: {
                    "Accept": "application/json",
                    "Content-Type": "application/json",
                    "Authorization": authHeader || ""
                },
                body: JSON.stringify({ userId, action, entityName, recordId, oldValues, newValues })
            });
        }
        catch (error) {
            console.error(`Failed to trigger audit log:`, error);
        }
    }
    async getAllTickets(page = 1, pageSize = 10, authToken) {
        const [tickets, total] = await this.ticketRepository.findAndCount({
            relations: ["attachments"],
            skip: (page - 1) * pageSize,
            take: pageSize,
            order: { createdAt: "DESC" }
        });
        // Enrich with creator names from UsersMicroService
        let enrichedTickets = tickets;
        if (authToken) {
            try {
                const usersResponse = await fetch("http://localhost:5001/api/users", {
                    headers: { "Authorization": authToken }
                });
                if (usersResponse.ok) {
                    const users = await usersResponse.json();
                    const userMap = new Map(users.map(u => [u.id, u.fullName]));
                    enrichedTickets = tickets.map(ticket => ({
                        ...ticket,
                        creatorName: userMap.get(ticket.creatorId) || "Unknown User"
                    }));
                }
            }
            catch (error) {
                console.error("Failed to fetch users for enrichment:", error);
            }
        }
        return { data: enrichedTickets, total };
    }
    async getMyTickets(userId, page = 1, pageSize = 10, authToken) {
        const [tickets, total] = await this.ticketRepository.findAndCount({
            where: [{ creatorId: userId }, { assignedAgentId: userId }],
            relations: ["attachments"],
            skip: (page - 1) * pageSize,
            take: pageSize,
            order: { createdAt: "DESC" }
        });
        // Enrich with creator names from UsersMicroService
        let enrichedTickets = tickets;
        if (authToken) {
            try {
                const usersResponse = await fetch("http://localhost:5001/api/users", {
                    headers: { "Authorization": authToken }
                });
                if (usersResponse.ok) {
                    const users = await usersResponse.json();
                    const userMap = new Map(users.map(u => [u.id, u.fullName]));
                    enrichedTickets = tickets.map(ticket => ({
                        ...ticket,
                        creatorName: userMap.get(ticket.creatorId) || "Unknown User"
                    }));
                }
            }
            catch (error) {
                console.error("Failed to fetch users for enrichment:", error);
            }
        }
        return { data: enrichedTickets, total };
    }
    async getTicketById(id) {
        const ticket = await this.ticketRepository.findOne({
            where: { id },
            relations: ["attachments"],
        });
        return ticket;
    }
    async updateTicket(id, request, authHeader) {
        const ticket = await this.ticketRepository.findOneBy({ id });
        if (!ticket)
            throw new Error("Ticket not found");
        const oldStatus = ticket.status;
        let isDirty = false;
        if (request.title) {
            ticket.title = request.title;
            isDirty = true;
        }
        if (request.description) {
            ticket.description = request.description;
            isDirty = true;
        }
        if (request.priority !== undefined) {
            ticket.priority = request.priority;
            isDirty = true;
        }
        if (request.status !== undefined) {
            ticket.status = request.status;
            isDirty = true;
        }
        const updatedTicket = await this.ticketRepository.save(ticket);
        if (request.status !== undefined && oldStatus !== request.status) {
            // Audit Log
            await this.triggerAuditLog(ticket.creatorId, "UPDATE", "Ticket", ticket.id, { ...ticket, status: oldStatus }, ticket, authHeader);
            await this.triggerNotification(ticket.creatorId, "Ticket Status Updated", `Your ticket "${ticket.title}" status has been changed to ${this.getStatusLabel(ticket.status)}.`, authHeader);
        }
        else if (isDirty) {
            // Audit Log for other updates
            await this.triggerAuditLog(ticket.creatorId, "UPDATE", "Ticket", ticket.id, null, ticket, authHeader);
        }
        return updatedTicket;
    }
    getStatusLabel(status) {
        switch (status) {
            case enums_1.TicketStatus.Open: return "Open";
            case enums_1.TicketStatus.InProgress: return "In Progress";
            case enums_1.TicketStatus.Resolved: return "Resolved";
            case enums_1.TicketStatus.Closed: return "Closed";
            case enums_1.TicketStatus.Canceled: return "Canceled";
            default: return "Unknown";
        }
    }
    async updateStatus(id, status, authHeader) {
        const ticket = await this.ticketRepository.findOneBy({ id });
        if (!ticket)
            throw new Error("Ticket not found");
        const oldStatus = ticket.status;
        ticket.status = status;
        const updatedTicket = await this.ticketRepository.save(ticket);
        if (oldStatus !== status) {
            // Audit Log
            await this.triggerAuditLog(ticket.creatorId, "UPDATE_STATUS", "Ticket", ticket.id, { status: oldStatus }, { status: status }, authHeader);
            await this.triggerNotification(ticket.creatorId, "Ticket Status Updated", `Your ticket "${ticket.title}" status has been changed to ${this.getStatusLabel(status)}.`, authHeader);
        }
        return updatedTicket;
    }
    async assignTicket(id, agentId, authHeader) {
        const ticket = await this.ticketRepository.findOneBy({ id });
        if (!ticket)
            throw new Error("Ticket not found");
        ticket.assignedAgentId = agentId;
        ticket.status = enums_1.TicketStatus.InProgress;
        const updatedTicket = await this.ticketRepository.save(ticket);
        // Audit Log
        await this.triggerAuditLog(ticket.creatorId, "ASSIGN", "Ticket", ticket.id, { assignedAgentId: null }, { assignedAgentId: agentId }, authHeader);
        await this.triggerNotification(ticket.creatorId, "Ticket Assigned", `Your ticket "${ticket.title}" has been assigned to an agent and is now in progress.`, authHeader);
        return updatedTicket;
    }
    async deleteTicket(id, userId, authHeader) {
        const ticket = await this.ticketRepository.findOneBy({ id });
        if (!ticket)
            throw new Error("Ticket not found");
        const oldData = { ...ticket };
        await this.ticketRepository.remove(ticket);
        // Audit Log
        if (userId) {
            await this.triggerAuditLog(userId, "DELETE", "Ticket", id, oldData, null, authHeader);
        }
    }
    async getAttachment(ticketId, attachmentId) {
        const attachmentRepository = data_source_1.AppDataSource.getRepository(TicketAttachment_1.TicketAttachment);
        const attachment = await attachmentRepository.findOne({
            where: { id: attachmentId, ticketId: ticketId }
        });
        if (!attachment)
            throw new Error("Attachment not found for this ticket");
        return attachment;
    }
    async uploadAttachment(ticketId, uploaderId, file) {
        const ticket = await this.ticketRepository.findOneBy({ id: ticketId });
        if (!ticket)
            throw new Error("Ticket not found");
        // Upload to Cloudinary
        let fileUrl;
        try {
            fileUrl = await this.cloudinaryService.uploadImage(file.buffer);
        }
        catch (error) {
            throw new Error("Failed to upload image to Cloudinary");
        }
        const attachmentRepository = data_source_1.AppDataSource.getRepository(TicketAttachment_1.TicketAttachment);
        const attachment = attachmentRepository.create({
            fileName: file.originalname,
            filePath: fileUrl,
            contentType: file.mimetype,
            size: file.size,
            ticketId: ticketId,
            uploaderId: uploaderId,
        });
        const savedAttachment = await attachmentRepository.save(attachment);
        return savedAttachment;
    }
}
exports.TicketService = TicketService;
//# sourceMappingURL=TicketService.js.map