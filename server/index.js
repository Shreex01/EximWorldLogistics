import path from "node:path";
import { fileURLToPath } from "node:url";
import "dotenv/config";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import nodemailer from "nodemailer";
import { z } from "zod";

const app = express();
const port = Number(process.env.PORT || 3000);
const emailAddress = "Eximworld@gmail.com";
const here = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(here, "..");
const quoteSchema = z.object({
  name: z.string({ error: "Enter your name." }).trim().min(1, "Enter your name.").max(100),
  email: z.string({ error: "Enter a valid email address." }).trim().email("Enter a valid email address.").max(254),
  origin: z.string({ error: "Enter a shipment origin." }).trim().min(1, "Enter a shipment origin.").max(120),
  destination: z.string({ error: "Enter a shipment destination." }).trim().min(1, "Enter a shipment destination.").max(120),
  commodity: z.string({ error: "Enter a commodity." }).trim().min(1, "Enter a commodity.").max(160),
  weightVolume: z.string({ error: "Enter weight or volume." }).trim().min(1, "Enter weight or volume.").max(80),
  mode: z.string({ error: "Choose a preferred mode." }).trim().min(1, "Choose a preferred mode.").max(80),
});

app.disable("x-powered-by");
app.use(helmet());
const quoteRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 8,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { message: "Too many quote requests. Please wait before trying again." },
});

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.post("/api/quote", quoteRateLimit, express.json({ limit: "10kb" }), async (request, response) => {
  const parsed = quoteSchema.safeParse(request.body);

  if (!parsed.success) {
    return response.status(400).json({
      message: parsed.error.issues[0]?.message || "Check the shipment details and try again.",
    });
  }

  const { SMTP_HOST, SMTP_USER, SMTP_PASSWORD } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD) {
    return response.status(503).json({
      message: "Quote email isn't configured yet.",
    });
  }

  const smtpPort = Number(process.env.SMTP_PORT || 587);
  if (!Number.isInteger(smtpPort) || smtpPort < 1 || smtpPort > 65535) {
    console.error("Invalid SMTP_PORT configuration.");
    return response.status(500).json({ message: "Quote email is temporarily unavailable." });
  }

  const { name, email, origin, destination, commodity, weightVolume, mode } = parsed.data;
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: smtpPort,
    secure: process.env.SMTP_SECURE === "true",
    auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 30_000,
  });

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM || SMTP_USER,
      to: process.env.QUOTE_TO || emailAddress,
      replyTo: email,
      subject: "Freight quote request from Exim World website",
      text: [
        "New freight quote request",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Origin: ${origin}`,
        `Destination: ${destination}`,
        `Commodity: ${commodity}`,
        `Weight / volume: ${weightVolume}`,
        `Preferred mode: ${mode}`,
      ].join("\n"),
    });
  } catch (error) {
    console.error("Quote email delivery failed:", error);
    return response.status(502).json({
      message: "We couldn't deliver your quote request right now.",
    });
  } finally {
    transporter.close();
  }

  return response.status(202).json({
    message: "Your quote request has been sent. The Exim World team can follow up by email.",
  });
});

app.use("/api", (_request, response) => {
  response.status(404).json({ message: "API route not found." });
});

const distPath = path.join(projectRoot, "dist");
app.use(express.static(distPath));
app.get("*", (request, response, next) => {
  if (path.extname(request.path) || !request.accepts("html")) return next();

  response.sendFile(path.join(distPath, "index.html"), (error) => {
    if (error) next(error.status === 404 ? undefined : error);
  });
});

app.use((error, _request, response, next) => {
  if (response.headersSent) return next(error);

  if (error.type === "entity.too.large") {
    return response.status(413).json({ message: "The request is too large. Shorten the shipment details and try again." });
  }
  if (error.status === 400) {
    return response.status(400).json({ message: "The quote request could not be read. Check the shipment details and try again." });
  }
  if (error.status === 415) {
    return response.status(415).json({ message: "The quote request uses an unsupported encoding." });
  }

  console.error("Request failed:", error);
  return response.status(500).json({ message: "Something went wrong. Please email Exim World directly." });
});

app.listen(port, () => {
  console.log(`Exim World Logistics server listening on port ${port}`);
});
