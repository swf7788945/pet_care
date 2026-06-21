import { NextResponse } from "next/server";
import { bookingSchema } from "@/lib/booking";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "请求内容不是有效的 JSON" }, { status: 400 });
  }

  const result = bookingSchema.safeParse(payload);

  if (!result.success) {
    return NextResponse.json(
      {
        error: "预约信息填写有误",
        fields: result.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  try {
    const booking = await prisma.booking.create({ data: result.data });
    return NextResponse.json({ id: booking.id }, { status: 201 });
  } catch (error) {
    console.error("Failed to create booking", error);
    return NextResponse.json(
      { error: "预约暂时无法提交，请稍后再试" },
      { status: 500 },
    );
  }
}
