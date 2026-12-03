
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const {
      user_name,
      user_email,
      phone,
      project_type,
      message,
    } = await request.json();

    // Validate required fields
    if (!user_name?.trim() || !phone?.trim()) {
      return NextResponse.json(
        { success: false, message: "Name and phone are required" },
        { status: 400 }
      );
    }

    // Secure credentials
    const enterpriseId = process.env.TELECRM_ENTERPRISE_ID;
    const token = process.env.TELECRM_API_TOKEN;

    if (!enterpriseId || !token) {
      console.error("TeleCRM credentials missing");

      return NextResponse.json(
        { success: false, message: "TeleCRM configuration missing" },
        { status: 500 }
      );
    }

    // Format Indian phone number
    let formattedPhone = phone.replace(/\D/g, "");

    if (formattedPhone.length === 10) {
      formattedPhone = "91" + formattedPhone;
    } else if (
      formattedPhone.length === 11 &&
      formattedPhone.startsWith("0")
    ) {
      formattedPhone = "91" + formattedPhone.slice(1);
    }

    if (
      formattedPhone.length < 11 ||
      formattedPhone.length > 15
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid phone number" },
        { status: 400 }
      );
    }

    // Prepare TeleCRM fields
    const fields: Record<string, string> = {
      name: user_name.trim(),
      phone: formattedPhone,
      lead_source: "Website",
    };

    if (user_email?.trim()) {
      fields.email = user_email.trim();
    }

    // These must match your TeleCRM custom field API names
    if (project_type?.trim()) {
      fields.project_type = project_type.trim();
    }

    if (message?.trim()) {
      fields.message = message.trim();
    }

    // Submit lead to TeleCRM
    const response = await fetch(
      `https://next-api.telecrm.in/enterprise/${encodeURIComponent(
        enterpriseId
      )}/autoupdatelead`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ fields }),
        cache: "no-store",
      }
    );

    const responseText = await response.text();

    // Async API returns plain-text errors for non-2xx responses
    if (!response.ok) {
      console.error(
        "TeleCRM HTTP error:",
        response.status,
        responseText
      );

      return NextResponse.json(
        {
          success: false,
          message: "TeleCRM rejected the request",
        },
        { status: 502 }
      );
    }

    let result;

    try {
      result = JSON.parse(responseText);
    } catch {
      console.error("Invalid TeleCRM response:", responseText);

      return NextResponse.json(
        {
          success: false,
          message: "Invalid response from TeleCRM",
        },
        { status: 502 }
      );
    }

    if (!["Created", "Updated"].includes(result.status)) {
      console.error("TeleCRM API error:", result);

      return NextResponse.json(
        {
          success: false,
          message:
            result.errorMessage ||
            "TeleCRM lead submission failed",
        },
        { status: 502 }
      );
    }

    console.log("TeleCRM lead submitted:", {
      status: result.status,
      leadId: result.modifiedLeadIds?.[0],
    });

    return NextResponse.json({
      success: true,
      message: "Lead successfully submitted to TeleCRM",
      status: result.status,
      leadId: result.modifiedLeadIds?.[0] || null,
    });

  } catch (error) {
    console.error("TeleCRM integration error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Internal server error",
      },
      { status: 500 }
    );
  }
}
