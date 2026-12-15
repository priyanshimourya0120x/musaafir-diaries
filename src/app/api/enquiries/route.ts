
import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const required = [
      "name",
      "phone",
      "email",
      "destination",
      "trip",
      "travelDate",
      "travellers",
      "consent",
    ];

    for (const key of required) {
      if (
        body[key] === undefined ||
        body[key] === null ||
        body[key] === "" ||
        (key === "consent" && body[key] !== true)
      ) {
        return NextResponse.json(
          { error: `Please complete ${key}.` },
          { status: 400 }
        );
      }
    }

    if (!/^[+\d()\s-]{8,20}$/.test(String(body.phone))) {
      return NextResponse.json(
        { error: "Enter a valid mobile number." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(body.email))) {
      return NextResponse.json(
        { error: "Enter a valid email address." },
        { status: 400 }
      );
    }

    const refCode = `MD-${Date.now().toString(36).toUpperCase()}`;

    const supabase = getSupabaseAdmin();

    const { error } = await supabase.from("enquiries").insert({
      ref_code: refCode,
      full_name: String(body.name).slice(0, 120),
      mobile: String(body.phone).slice(0, 24),
      email: String(body.email).slice(0, 180),
      destination: String(body.destination).slice(0, 120),
      trip: String(body.trip).slice(0, 160),
      preferred_date: body.travelDate || null,
      travellers: Math.max(1, Math.min(30, Number(body.travellers) || 1)),
      message: String(body.message || "").slice(0, 3000),
      status: "New",
      consent: true,
    });

    if (error) {
      console.error("SUPABASE INSERT ERROR:", error);

      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      refCode,
      whatsapp: `https://wa.me/919006146119?text=${encodeURIComponent(
        `Hello Musaafir Diaries, I submitted enquiry ${refCode} for ${body.destination}. Please guide me.`
      )}`,
    });

  } catch (err) {
    console.error("ENQUIRY API ERROR:", err);

    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const token = req.headers
      .get("authorization")
      ?.replace(/^Bearer\s+/i, "");

    if (!token) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const supabase = getSupabaseAdmin();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser(token);

    if (authError || !user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { data: admin, error: adminError } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", user.id)
      .maybeSingle();

    if (adminError) throw adminError;

    if (!admin) {
      return NextResponse.json(
        { error: "Admin access required" },
        { status: 403 }
      );
    }

    const { data, error } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(500);

    if (error) throw error;

    return NextResponse.json({
      enquiries: data || [],
    });

  } catch (err) {
    console.error("ADMIN ENQUIRIES ERROR:", err);

    return NextResponse.json(
      { error: "Could not load enquiries. Check Supabase setup." },
      { status: 500 }
    );
  }
}
