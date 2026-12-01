import { z } from "zod";

export const quoteSchema = z.object({
  name: z.string({ error: "Enter your name." }).trim().min(1, "Enter your name.").max(100),
  email: z.string({ error: "Enter a valid email address." }).trim().email("Enter a valid email address.").max(254),
  origin: z.string({ error: "Enter a shipment origin." }).trim().min(1, "Enter a shipment origin.").max(120),
  destination: z.string({ error: "Enter a shipment destination." }).trim().min(1, "Enter a shipment destination.").max(120),
  commodity: z.string({ error: "Enter a commodity." }).trim().min(1, "Enter a commodity.").max(160),
  weightVolume: z.string({ error: "Enter weight or volume." }).trim().min(1, "Enter weight or volume.").max(80),
  mode: z.string({ error: "Choose a preferred mode." }).trim().min(1, "Choose a preferred mode.").max(80),
});

export const quoteRecipient = "Eximworld@gmail.com";
export const quoteSubject = "Freight quote request from Exim World website";
export const quoteAccepted = "Your quote request has been sent. The Exim World team can follow up by email.";

export function quoteText({ name, email, origin, destination, commodity, weightVolume, mode }) {
  return [
    "New freight quote request",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Origin: ${origin}`,
    `Destination: ${destination}`,
    `Commodity: ${commodity}`,
    `Weight / volume: ${weightVolume}`,
    `Preferred mode: ${mode}`,
  ].join("\n");
}
