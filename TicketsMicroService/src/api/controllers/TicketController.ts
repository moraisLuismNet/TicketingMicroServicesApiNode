import { Request, Response } from "express";
import { TicketService } from "../../application/services/TicketService";

export class TicketController {
  private ticketService = new TicketService();

  async create(req: Request, res: Response) {
    try {
      const userId = (req as any).user.id;
      const authHeader = req.headers.authorization;
      const result = await this.ticketService.createTicket(req.body, userId, authHeader);
      res.status(201).json(result);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async getAll(req: Request, res: Response) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const pageSize = parseInt(req.query.pageSize as string) || 10;
      const authHeader = req.headers.authorization;
      const result = await this.ticketService.getAllTickets(page, pageSize, authHeader);
      res.json(result);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const idParam = req.params.id;
      if (!idParam) return res.status(400).json({ message: "ID is required" });
      const id = parseInt(Array.isArray(idParam) ? idParam[0]! : idParam);
      if (isNaN(id)) return res.status(400).json({ message: "Invalid ID format" });
      const result = await this.ticketService.getTicketById(id);
      if (!result) return res.status(404).json({ message: "Ticket not found" });
      res.json(result);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  async updateStatus(req: Request, res: Response) {
    try {
      const idParam = req.params.id;
      if (!idParam) return res.status(400).json({ message: "ID is required" });
      const id = parseInt(Array.isArray(idParam) ? idParam[0]! : idParam);
      if (isNaN(id)) return res.status(400).json({ message: "Invalid ID format" });
      const authHeader = req.headers.authorization;
      const result = await this.ticketService.updateStatus(id, req.body.status, authHeader);
      res.json(result);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async assign(req: Request, res: Response) {
    try {
      const idParam = req.params.id;
      if (!idParam) return res.status(400).json({ message: "ID is required" });
      const id = parseInt(Array.isArray(idParam) ? idParam[0]! : idParam);
      if (isNaN(id)) return res.status(400).json({ message: "Invalid ID format" });
      const authHeader = req.headers.authorization;
      const result = await this.ticketService.assignTicket(id, req.body.agentId, authHeader);
      res.json(result);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const idParam = req.params.id;
      if (!idParam) return res.status(400).json({ message: "ID is required" });
      const id = parseInt(Array.isArray(idParam) ? idParam[0]! : idParam);
      if (isNaN(id)) return res.status(400).json({ message: "Invalid ID format" });
      const authHeader = req.headers.authorization;
      const result = await this.ticketService.updateTicket(id, req.body, authHeader);
      res.json(result);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const idParam = req.params.id;
      if (!idParam) return res.status(400).json({ message: "ID is required" });
      const id = parseInt(Array.isArray(idParam) ? idParam[0]! : idParam);
      if (isNaN(id)) return res.status(400).json({ message: "Invalid ID format" });
      const userId = (req as any).user.id;
      const authHeader = req.headers.authorization;
      await this.ticketService.deleteTicket(id, userId, authHeader);
      res.status(204).send();
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async getMyTickets(req: Request, res: Response) {
    try {
      const userId = (req as any).user.id;
      const page = parseInt(req.query.page as string) || 1;
      const pageSize = parseInt(req.query.pageSize as string) || 10;
      const authHeader = req.headers.authorization;
      const result = await this.ticketService.getMyTickets(userId, page, pageSize, authHeader);
      res.json(result);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  async getAttachment(req: Request, res: Response) {
    try {
      const ticketId = parseInt(req.params.id as string);
      if (isNaN(ticketId)) return res.status(400).json({ message: "Invalid Ticket ID format" });
      const attachmentId = parseInt(req.params.attachmentId as string);
      if (isNaN(attachmentId)) return res.status(400).json({ message: "Invalid Attachment ID format" });
      const result = await this.ticketService.getAttachment(ticketId, attachmentId);
      res.json(result);
    } catch (error: any) {
      res.status(404).json({ message: error.message });
    }
  }

  async uploadAttachment(req: Request, res: Response) {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }
      const ticketId = parseInt(req.params.id as string);
      if (isNaN(ticketId)) return res.status(400).json({ message: "Invalid Ticket ID format" });
      const uploaderId = (req as any).user.id;
      const result = await this.ticketService.uploadAttachment(ticketId, uploaderId, req.file);
      res.status(201).json(result);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }
}
