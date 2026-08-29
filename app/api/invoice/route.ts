import { NextRequest, NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { createInvoice, parseInvoice } from "@/lib/invoice";
export const runtime = "nodejs";

const safeName = (v:string) => v.replace(/[^a-z0-9]+/gi,"_").replace(/^_|_$/g,"").slice(0,60) || "Customer";
export async function POST(request: NextRequest) {
  if (!await isAuthenticated()) return NextResponse.json({ error: "Your session has expired. Please sign in again." }, { status: 401 });
  try { const data = await request.json(); const parsed = parseInvoice(data); const pdf = await createInvoice(data); const filename=`MK_REALTORS_Invoice_${safeName(parsed.customerName)}_${parsed.date}.pdf`; const body = pdf.buffer.slice(pdf.byteOffset, pdf.byteOffset + pdf.byteLength) as ArrayBuffer; return new NextResponse(body, { headers: { "Content-Type":"application/pdf", "Content-Disposition":`attachment; filename="${filename}"`, "Cache-Control":"no-store" } }); }
  catch { return NextResponse.json({ error: "Something went wrong while generating the invoice. Please check the entered details and try again." }, { status: 400 }); }
}
