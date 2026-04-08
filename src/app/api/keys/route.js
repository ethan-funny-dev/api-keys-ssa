import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabaseServer";
import crypto from "crypto"; // Node built-in
const prefixApiKey = process.env.PREFIX_API_KEY;

function generateApiKey() {
  // Example: "tv1y_" + 32 chars
  const raw = crypto.randomBytes(24).toString("base64url").slice(0, 32);
  return `${prefixApiKey}_` + raw;
}

function keyPrefixFromFullKey(full) {
  // Show first 8 chars, then stars
  const visible = full.slice(0, 8);
  return `${visible}${"*".repeat(24)}`;
}

export async function GET() {
  const supabase = getSupabaseServerClient();

  const { data, error } = await supabase
    .from("api_keys")
    .select("id, name, key_prefix, full_key, usage_count, created_at, last_used_at")
    .order("created_at", { ascending: true });

  if (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to load keys" }, { status: 500 });
  }

  // Shape to match your dashboard expectations
  const result = data.map((k) => ({
    id: k.id,
    name: k.name,
    prefix: k.key_prefix,
    fullKey: k.full_key,
    usage: k.usage_count,
    createdAt: k.created_at,
    lastUsedAt: k.last_used_at,
  }));

  return NextResponse.json(result);
}

export async function POST(request) {
  const supabase = getSupabaseServerClient();
  const body = await request.json().catch(() => ({}));
  const name = (body.name || "").trim();

  if (!name) {
    return NextResponse.json({ error: "Name is required" }, { status: 400 });
  }

  // Generate a new key and prefix; hash in real production
  const fullKey = generateApiKey();
  const keyPrefix = keyPrefixFromFullKey(fullKey);

  const { data, error } = await supabase
    .from("api_keys")
    .insert({
      name,
      key_prefix: keyPrefix,
      full_key: fullKey, // swap to hash later
      usage_count: 0,
    })
    .select("id, name, key_prefix, full_key, usage_count, created_at, last_used_at")
    .single();

  if (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to create key" },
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
    plainKey: fullKey, // used once by your UI
  };

  return NextResponse.json(response, { status: 201 });
}