import { NextResponse } from "next/server";
import { tablesStore } from "@/lib/data";

export async function GET() {
  return NextResponse.json({ data: tablesStore });
}