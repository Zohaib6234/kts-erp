import { prisma } from "@/lib/prisma";

// GET ALL BUSES
export async function GET() {
  try {
    const buses = await prisma.bus.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return Response.json(buses);
  } catch (error) {
    console.error(error);

    return Response.json(
      { error: "Failed to fetch buses" },
      { status: 500 }
    );
  }
}

// ADD NEW BUS
export async function POST(req: Request) {
  try {
    const body = await req.json();

    const bus = await prisma.bus.create({
      data: {
        busNumber: body.busNumber,
        registration: body.registration,
        company: body.company,
        model: body.model,
        route: body.route,
        capacity: Number(body.capacity),
        manufactureYear: Number(body.manufactureYear),
        status: body.status,
      },
    });

    return Response.json(bus);
  } catch (error) {
    console.error(error);

    return Response.json(
      { error: "Failed to create bus" },
      { status: 500 }
    );
  }
}