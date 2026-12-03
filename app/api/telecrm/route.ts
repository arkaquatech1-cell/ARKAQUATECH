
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

    // Validate required fields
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

    // TeleCRM configuration
    const enterpriseId = process.env.TELECRM_ENTERPRISE_ID;
    const token = process.env.TELECRM_API_TOKEN;

    if (!enterpriseId || !token) {
      console.error("TeleCRM environment variables are missing");

      return NextResponse.json(
        { success: false, message: "TeleCRM configuration missing" },
        { status: 500 }
      );
    }

    // Format phone number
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
    };

    if (typeof user_email === "string" && user_email.trim()) {
      fields.email = user_email.trim();
    }

    if (typeof project_type === "string" && project_type.trim()) {
      fields.project_type = project_type.trim();
    }

    if (typeof message === "string" && message.trim()) {
      fields.message = message.trim();
    }

    const apiUrl =
      `https://next-api.telecrm.in/enterprise/` +
      `${encodeURIComponent(enterpriseId)}/autoupdatelead`;

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/json, text/plain",
      },
      body: JSON.stringify({ fields }),
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });

    const responseText = (await response.text()).trim();

    console.log("TeleCRM HTTP status:", response.status);
    console.log("TeleCRM response:", responseText);

    // Handle HTTP errors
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

    // Handle plain text response
    if (responseText.toUpperCase() === "OK") {
      console.log("TeleCRM returned OK");

      return NextResponse.json({
        success: true,
        message: "TeleCRM returned OK",
        telecrmResponse: "OK",
      });
    }

    // Handle JSON response
    let result: {
      status?: string;
      errorMessage?: string;
      modifiedLeadIds?: string[];
    };

    try {
      result = JSON.parse(responseText);
    } catch {
      console.error("Unexpected TeleCRM response:", responseText);

      return NextResponse.json(
        {
          success: false,
          message: "Unexpected response from TeleCRM",
          telecrmResponse: responseText,
        },
        { status: 502 }
      );
    }

    if (result.status === "Error") {
      return NextResponse.json(
        {
          success: false,
          message:
            result.errorMessage ||
            "TeleCRM lead submission failed",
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

    const isTimeout =
      error instanceof Error &&
      (error.name === "TimeoutError" ||
        error.name === "AbortError");

    return NextResponse.json(
      {
        success: false,
        message: isTimeout
          ? "TeleCRM request timed out"
          : "Internal server error",
      },
      { status: isTimeout ? 504 : 500 }
    );
  }
}
