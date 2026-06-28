import { prisma } from "@/lib/prisma";

// GET ALL DRIVERS
export async function GET() {
  try {
    const drivers = await prisma.driver.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return Response.json(drivers);
  } catch (error) {
    console.error(error);

    return Response.json(
      { error: "Failed to fetch drivers" },
      { status: 500 }
    );
  }
}

// CREATE DRIVER
export async function POST(req: Request) {
  try {
    const body = await req.json();

    const driver = await prisma.driver.create({
      data: {
        name: body.name,
        fatherName: body.fatherName,
        cnic: body.cnic,
        licenseNumber: body.licenseNumber,
        phone: body.phone,
        address: body.address,
        joiningDate: new Date(body.joiningDate),
        salary: Number(body.salary),
        status: body.status,
      },
    });

    return Response.json(driver);
  } catch (error) {
    console.error(error);

    return Response.json(
      { error: "Failed to create driver" },
      { status: 500 }
    );
  }
}