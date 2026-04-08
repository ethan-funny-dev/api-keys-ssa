import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabaseServer";

export async function PUT(request, ctx) {
  const { id } = await ctx.params;
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  
  const supabase = getSupabaseServerClient();
  const body = await request.json().catch(() => ({}));
  const name = (body.name || "").trim();

  if (!name) {
    return NextResponse.json({ error: "Name is required" }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("api_keys")
    .update({ name })
    .eq("id", id)
    .select("id, name, key_prefix, full_key, usage_count, created_at, last_used_at")
    .single();

  if (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to update key" },
      { status: 500 }
    );
  }

  const response = {
    id: data.id,
    name: data.name,
    prefix: data.key_prefix,
    fullKey: data.full_key,
    usage: data.usage_count,
    createdAt: data.created_at,
    lastUsedAt: data.last_used_at,
  };

  return NextResponse.json(response);
}

export async function DELETE(request, ctx) {
  const { id } = await ctx.params;
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const supabase = getSupabaseServerClient();

  const { error } = await supabase.from("api_keys").delete().eq("id", id);

  if (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to delete key" },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}