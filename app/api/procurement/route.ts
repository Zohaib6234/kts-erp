import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const procurement = await prisma.procurement.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return Response.json(procurement);
  } catch (error) {
    return Response.json(
      { error: "Failed to fetch procurement" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const procurement = await prisma.procurement.create({
      data: {
        itemName: body.itemName,
        category: body.category,
        quantity: Number(body.quantity),
        unit: body.unit,
        supplier: body.supplier,
        estimatedCost: Number(body.estimatedCost),
        createdBy: body.createdBy,
        department: body.department,
      },
    });

    return Response.json(procurement);
  } catch (error) {
    console.error(error);

    return Response.json(
      { error: "Failed to create procurement" },
      { status: 500 }
    );
  }
}