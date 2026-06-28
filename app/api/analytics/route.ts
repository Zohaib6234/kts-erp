import { prisma } from "@/lib/prisma";

export async function GET() {
  const totalTickets = await prisma.ticket.count();
  const totalBuses = await prisma.bus.count();

  const revenue = await prisma.ticket.aggregate({
    _sum: {
      amount: true,
    },
  });

  const procurement = await prisma.procurement.aggregate({
    _sum: {
      cost: true,
    },
  });

  return Response.json({
    totalTickets,
    totalBuses,
    totalRevenue: revenue._sum.amount || 0,
    totalProcurementCost: procurement._sum.cost || 0,
  });
}

