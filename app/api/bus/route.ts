import { prisma } from "@/lib/prisma";

export async function GET() {
  const buses = await prisma.bus.findMany();
  return Response.json(buses);
}

export async function POST(req: Request) {
  const data = await req.json();

  const bus = await prisma.bus.create({
    data: {
      busNumber: data.busNumber,
      registration: data.registration,
      route: data.route,
      capacity: data.capacity,
    },
  });

  return Response.json(bus);
}
