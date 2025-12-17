'use server';

/**
 * @fileOverview This file defines a Genkit flow for intelligently escalating overdue order notifications.
 *
 * - escalateNotification - A function that determines if an overdue order notification should be escalated.
 * - EscalateNotificationInput - The input type for the escalateNotification function.
 * - EscalateNotificationOutput - The return type for the escalateNotification function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EscalateNotificationInputSchema = z.object({
  orderId: z.string().describe('The ID of the order.'),
  clientName: z.string().describe('The name of the client.'),
  orderType: z.string().describe('The type of order (portrait, frame, etc.).'),
  status: z.string().describe('The current status of the order (NEW, ASSIGNED, etc.).'),
  assignedDesigner: z.string().describe('The user ID of the assigned designer.'),
  dueAt: z.string().describe('The due date of the order in ISO format.'),
  daysOverdue: z.number().describe('The number of days the order is overdue.'),
  designerWorkload: z.number().describe('The current workload of the assigned designer (number of active orders).'),
  historicalResolutionTime: z.number().describe('The average time it takes for this designer to complete similar orders (in days).'),
  notes: z.string().optional().describe('Any notes associated with the order.'),
});
export type EscalateNotificationInput = z.infer<typeof EscalateNotificationInputSchema>;

const EscalateNotificationOutputSchema = z.object({
  escalate: z.boolean().describe('Whether the notification should be immediately escalated.'),
  reason: z.string().describe('The reason for the escalation decision.'),
});
export type EscalateNotificationOutput = z.infer<typeof EscalateNotificationOutputSchema>;

export async function escalateNotification(input: EscalateNotificationInput): Promise<EscalateNotificationOutput> {
  return escalateNotificationFlow(input);
}

const escalateNotificationPrompt = ai.definePrompt({
  name: 'escalateNotificationPrompt',
  input: {schema: EscalateNotificationInputSchema},
  output: {schema: EscalateNotificationOutputSchema},
  prompt: `You are an AI assistant that analyzes overdue order details to determine if a notification should be immediately escalated to the lead designer and owner.

  Consider the following factors:
  *   Order criticality (based on client name, order type, and notes)
  *   Order status
  *   Days overdue
  *   Designer workload
  *   Historical resolution time for the designer on similar orders

  Given this information:
  Order ID: {{{orderId}}}
  Client Name: {{{clientName}}}
  Order Type: {{{orderType}}}
  Status: {{{status}}}
  Assigned Designer: {{{assignedDesigner}}}
  Due At: {{{dueAt}}}
  Days Overdue: {{{daysOverdue}}}
  Designer Workload: {{{designerWorkload}}}
  Historical Resolution Time: {{{historicalResolutionTime}}}
  Notes: {{{notes}}}

  Decide whether to escalate the notification immediately. If the order is critical, significantly overdue, the designer has a high workload, or their historical resolution time is poor, then escalate the notification.

  Return a JSON object with the following format:
  {
    "escalate": true/false,
    "reason": "A brief explanation of why the notification should or should not be escalated."
  }`,
});

const escalateNotificationFlow = ai.defineFlow(
  {
    name: 'escalateNotificationFlow',
    inputSchema: EscalateNotificationInputSchema,
    outputSchema: EscalateNotificationOutputSchema,
  },
  async input => {
    const {output} = await escalateNotificationPrompt(input);
    return output!;
  }
);
