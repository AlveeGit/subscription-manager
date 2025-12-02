import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";

export async function GET() {
  await dbConnect();
  const users = await User.find({});
  return NextResponse.json(users);
}

export async function POST(req: NextRequest) {
  await dbConnect();
  const { name, email, password, role } = await req.json();
  if (!name || !email || !password) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 }
    );
  }
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return NextResponse.json({ error: "User already exists" }, { status: 409 });
  }
  const user = await User.create({
    name,
    email,
    password,
    role: role || "customer",
  });
  return NextResponse.json(user, { status: 201 });
}

export async function PUT(req: NextRequest) {
  await dbConnect();
  const { id, name, email, role } = await req.json();
  if (!id)
    return NextResponse.json({ error: "Missing user id" }, { status: 400 });
  const user = await User.findByIdAndUpdate(
    id,
    { name, email, role },
    { new: true }
  );
  if (!user)
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  return NextResponse.json(user);
}

export async function DELETE(req: NextRequest) {
  await dbConnect();
  const { id } = await req.json();
  if (!id)
    return NextResponse.json({ error: "Missing user id" }, { status: 400 });
  const user = await User.findByIdAndDelete(id);
  if (!user)
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  return NextResponse.json({ message: "User deleted" });
}
