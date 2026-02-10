"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailService = void 0;
class EmailService {
    apiKey = process.env.BREVO_API_KEY;
    senderEmail = process.env.BREVO_SENDER_EMAIL;
    senderName = process.env.BREVO_SENDER_NAME;
    async sendEmail(to, subject, content) {
        if (!this.apiKey || !this.senderEmail) {
            console.error("Email configuration missing");
            return;
        }
        try {
            const response = await fetch("https://api.brevo.com/v3/smtp/email", {
                method: "POST",
                headers: {
                    "Accept": "application/json",
                    "Content-Type": "application/json",
                    "api-key": this.apiKey
                },
                body: JSON.stringify({
                    sender: {
                        name: this.senderName || "Ticketing System",
                        email: this.senderEmail
                    },
                    to: [{ email: to }],
                    subject: subject,
                    htmlContent: `<html><body>${content}</body></html>`
                })
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(`Failed to send email: ${JSON.stringify(errorData)}`);
            }
            console.log(`Email sent successfully to ${to}`);
        }
        catch (error) {
            console.error("Error sending email:", error);
            throw error;
        }
    }
}
exports.EmailService = EmailService;
//# sourceMappingURL=EmailService.js.map