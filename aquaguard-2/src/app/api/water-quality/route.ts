import { NextRequest, NextResponse } from "next/server";

const WQP_BASE = "https://www.waterqualitydata.us";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const statecode = searchParams.get("statecode") || "";
  const characteristicName = searchParams.get("characteristicName") || "pH";
  const startDateLo = searchParams.get("startDateLo") || "";
  const startDateHi = searchParams.get("startDateHi") || "";
  const siteid = searchParams.get("siteid") || "";

  try {
    const params = new URLSearchParams({
      characteristicName,
      mimeType: "application/json",
      dataProfile: "narrowResult",
      sorted: "yes",
      zip: "no",
    });

    if (statecode) params.set("statecode", `US:${statecode}`);
    if (siteid) params.set("siteid", siteid);
    if (startDateLo) params.set("startDateLo", startDateLo);
    if (startDateHi) params.set("startDateHi", startDateHi);

    const url = `${WQP_BASE}/data/Result/search?${params.toString()}`;
    const response = await fetch(url, {
      headers: { Accept: "application/json" },
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          error: `Water Quality Portal returned status ${response.status}`,
          results: [],
        },
        { status: response.status }
      );
    }

    const data = await response.json();
    const list = Array.isArray(data) ? data : [];

    const results = list.slice(0, 100).map((item: Record<string, unknown>, idx: number) => ({
      id: String(item.ResultIdentifier || item.ActivityIdentifier || `wqp-${idx}`),
      location: String(item.MonitoringLocationName || "Unknown Location"),
      station: String(item.MonitoringLocationIdentifier || ""),
      date: String(item.ActivityStartDate || ""),
      parameter: String(item.CharacteristicName || characteristicName),
      value: item.ResultMeasureValue ?? "Not reported",
      unit: String(item["ResultMeasure/MeasureUnitCode"] || ""),
      organization: String(item.OrganizationFormalName || "Unknown Organization"),
      source: "EPA/USGS Water Quality Portal",
      originalUrl: item.MonitoringLocationIdentifier
        ? `https://www.waterqualitydata.us/provider/NWIS/${String(item.MonitoringLocationIdentifier).split("-")[0]}/${String(item.MonitoringLocationIdentifier)}/`
        : "https://www.waterqualitydata.us/",
    }));

    return NextResponse.json({
      results,
      total: list.length,
    });
  } catch (error) {
    console.error("WQP API error:", error);
    return NextResponse.json(
      {
        error: "Unable to reach the EPA/USGS Water Quality Portal right now.",
        results: [],
      },
      { status: 500 }
    );
  }
}
