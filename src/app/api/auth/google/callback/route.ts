import { NextRequest, NextResponse } from "next/server";
import { google } from "googleapis";
import { createClient } from "@/utils/supabase/server";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const error = request.nextUrl.searchParams.get("error");

  if (error) {
    return NextResponse.redirect(new URL(`/admin/studio?error=${encodeURIComponent(error)}`, request.url));
  }

  if (!code) {
    return NextResponse.redirect(new URL("/admin/studio?error=missing_code", request.url));
  }

  try {
    const clientId = process.env.GOOGLE_CLIENT_ID;
    const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
    const origin = request.nextUrl.origin;
    const redirectUri = `${origin}/api/auth/google/callback`;

    const oauth2Client = new google.auth.OAuth2(
      clientId,
      clientSecret,
      redirectUri
    );

    const { tokens } = await oauth2Client.getToken(code);
    
    if (!tokens.refresh_token) {
      console.warn("No refresh token returned by Google.");
    }

    const supabase = await createClient();

    // Store refresh token in settings table
    const { error: upsertError } = await supabase
      .from("settings")
      .upsert({
        key: "google_gsc_refresh_token",
        value: tokens.refresh_token || tokens.access_token || "", // fallback if refresh token is somehow missing
        updated_at: new Date().toISOString()
      });

    if (upsertError) {
      if (upsertError.code === "42P01") { // Table does not exist (relation "settings" does not exist)
        return NextResponse.redirect(new URL("/admin/studio?error=table_missing", request.url));
      }
      throw new Error(`Failed to save token to settings table: ${upsertError.message}`);
    }

    // Redirect back to Admin Studio indicating connection success
    return NextResponse.redirect(new URL("/admin/studio?success=gsc_connected", request.url));

  } catch (err: any) {
    console.error("GSC Callback Error:", err);
    return NextResponse.redirect(new URL(`/admin/studio?error=${encodeURIComponent(err.message)}`, request.url));
  }
}
