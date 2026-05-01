import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, phone, email, vehicleYear, vehicleMake, vehicleModel, serviceType, preferredDay, message } = body;

    if (!name || !phone) {
      return NextResponse.json(
        { error: "Name and phone are required" },
        { status: 400 }
      );
    }

    console.log("New appointment request:", {
      name,
      phone,
      email,
      vehicle: `${vehicleYear || ""} ${vehicleMake || ""} ${vehicleModel || ""}`.trim(),
      serviceType,
      preferredDay,
      message,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Invalid request" },
      { status: 400 }
    );
  }
}
