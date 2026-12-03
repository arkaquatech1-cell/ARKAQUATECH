
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      user_name,
      user_email,
      phone,
      project_type,
      message,
    } = body;

    if (
      typeof user_name !== "string" ||
      !user_name.trim() ||
      typeof phone !== "string" ||
      !phone.trim()
    ) {
      return NextResponse.json(
        { success: false, message: "Name and phone are required" },
        { status: 400 }
      );
    }

    const enterpriseId = process.env.TELECRM_ENTERPRISE_ID;
    const token = process.env.TELECRM_API_TOKEN;

    if (!enterpriseId || !token) {
      console.error("TeleCRM environment variables are missing");

      return NextResponse.json(
        { success: false, message: "TeleCRM configuration missing" },
        { status: 500 }
      );
    }

    let formattedPhone = phone.replace(/\D/g, "");

    if (formattedPhone.length === 10) {
      formattedPhone = "91" + formattedPhone;
    } else if (
      formattedPhone.length === 11 &&
      formattedPhone.startsWith("0")
    ) {
      formattedPhone = "91" + formattedPhone.slice(1);
    }

    if (formattedPhone.length < 11 || formattedPhone.length > 15) {
      return NextResponse.json(
        { success: false, message: "Invalid phone number" },
        { status: 400 }
      );
    }

    // Start with standard TeleCRM fields only.
    const fields: Record<string, string> = {
      name: user_name.trim(),
      phone: formattedPhone,
    };

    if (
      typeof user_email === "string" &&
      user_email.trim()
    ) {
      fields.email = user_email.trim();
    }

    const apiUrl =
      `https://next-api.telecrm.in/enterprise/` +
      `${encodeURIComponent(enterpriseId)}/autoupdatelead`;

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ fields }),
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });

    const responseText = await response.text();

    console.log("TeleCRM HTTP status:", response.status);
    console.log("TeleCRM response:", responseText);

    if (!response.ok) {
      return NextResponse.json(
        {
          success: false,
          message: "TeleCRM API rejected the request",
          telecrmStatus: response.status,
          telecrmResponse: responseText,
        },
        { status: 502 }
      );
    }

    let result: {
      status?: string;
      errorMessage?: string;
      modifiedLeadIds?: string[];
    };

    try {
      result = JSON.parse(responseText);
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid JSON response from TeleCRM",
          telecrmResponse: responseText,
        },
        { status: 502 }
      );
    }

    if (result.status === "Error") {
      return NextResponse.json(
        {
          success: false,
          message: result.errorMessage || "TeleCRM lead submission failed",
          telecrmResponse: result,
        },
        { status: 502 }
      );
    }

    if (
      result.status !== "Created" &&
      result.status !== "Updated"
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Unexpected TeleCRM response",
          telecrmResponse: result,
        },
        { status: 502 }
      );
    }

    console.log("TeleCRM lead successfully submitted");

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
        message:
          error instanceof Error && error.name === "TimeoutError"
            ? "TeleCRM request timed out"
            : "Internal server error",
      },
      { status: 500 }
    );
  }
}
