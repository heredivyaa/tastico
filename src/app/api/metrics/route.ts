import { NextResponse } from "next/server";
import client from "prom-client";

const register = new client.Registry();

client.collectDefaultMetrics({ register });

const httpRequests = new client.Counter({
  name: "http_requests_total",
  help: "Total HTTP Requests",
  registers: [register],
});

export async function GET() {
  httpRequests.inc();

  const metrics = await register.metrics();

  return new NextResponse(metrics, {
    status: 200,
    headers: {
      "Content-Type": register.contentType,
    },
  });
}