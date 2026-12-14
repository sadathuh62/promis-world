import { NextResponse } from "next/server";
export async function POST() {
  return NextResponse.json({
    error: "Payment gateway is not configured.",
    detail: "Configure approved bKash or Nagad merchant credentials and implement the provider-specific tokenization, create-payment, execute-payment, signature verification and callback flow before accepting live payments."
  }, { status: 501 });
}