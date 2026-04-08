import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabaseServer";

export async function POST(request) {
  const supabase = getSupabaseServerClient();
  const body = await request.json().catch(() => ({}));
  const apiKey = (body.apiKey || "").trim();

  if (!apiKey) {
    return NextResponse.json({ valid: false }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("api_keys")
    .select("id")
    .eq("full_key", apiKey)
    .maybeSingle();

  if (error) {
    return NextResponse.json({ valid: false }, { status: 500 });
  }

  return NextResponse.json({ valid: Boolean(data?.id) });
}