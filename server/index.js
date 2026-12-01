import path from "node:path";
import { fileURLToPath } from "node:url";
import "dotenv/config";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import nodemailer from "nodemailer";
import { quoteAccepted, quoteRecipient, quoteSchema, quoteSubject, quoteText } from "./quote.js";

const app = express();
const port = Number(process.env.PORT || 3000);
const here = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(here, "..");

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

  const { email } = parsed.data;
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
      to: process.env.QUOTE_TO || quoteRecipient,
      replyTo: email,
      subject: quoteSubject,
      text: quoteText(parsed.data),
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
    message: quoteAccepted,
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
