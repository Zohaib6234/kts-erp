import jwt from "jsonwebtoken";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return Response.json({ error: "User not found" }, { status: 404 });
    }

    console.log("Entered Password:", password);
console.log("Stored Password:", user.password);

const isValid = await bcrypt.compare(password, user.password);

console.log("Password Match:", isValid);

    if (!isValid) {
      return Response.json({ error: "Invalid password" }, { status: 401 });
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
        email: user.email,
      },
      process.env.JWT_SECRET!,
      { expiresIn: "1d" }
    );

    const response = Response.json({
  message: "Login successful",
  token, // 👈 ye add karo
  user: {
    id: user.id,
    name: user.name,
    role: user.role,
  },
});

    response.headers.set(
      "Set-Cookie",
      `token=${token}; Path=/; HttpOnly; Max-Age=86400`
    );

    return response;

  } catch (error) {
    console.log(error);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}

