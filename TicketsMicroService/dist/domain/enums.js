"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TicketStatus = exports.TicketPriority = void 0;
var TicketPriority;
(function (TicketPriority) {
    TicketPriority[TicketPriority["Low"] = 0] = "Low";
    TicketPriority[TicketPriority["Medium"] = 1] = "Medium";
    TicketPriority[TicketPriority["High"] = 2] = "High";
    TicketPriority[TicketPriority["Critical"] = 3] = "Critical";
})(TicketPriority || (exports.TicketPriority = TicketPriority = {}));
var TicketStatus;
(function (TicketStatus) {
    TicketStatus[TicketStatus["Open"] = 0] = "Open";
    TicketStatus[TicketStatus["InProgress"] = 1] = "InProgress";
    TicketStatus[TicketStatus["Resolved"] = 2] = "Resolved";
    TicketStatus[TicketStatus["Closed"] = 3] = "Closed";
    TicketStatus[TicketStatus["Canceled"] = 4] = "Canceled";
})(TicketStatus || (exports.TicketStatus = TicketStatus = {}));
//# sourceMappingURL=enums.js.map