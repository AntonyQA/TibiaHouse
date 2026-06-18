import { NextResponse } from "next/server";
import { calcExp, type ExpCalcInput } from "@/lib/exp";

export async function POST(req: Request) {
  let body: Partial<ExpCalcInput>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido." }, { status: 400 });
  }

  if (
    typeof body.currentLevel !== "number" ||
    typeof body.targetLevel !== "number" ||
    typeof body.rawExpPerHour !== "number" ||
    typeof body.hoursPerDay !== "number"
  ) {
    return NextResponse.json(
      {
        error:
          "Campos obrigatórios: currentLevel, targetLevel, rawExpPerHour, hoursPerDay (números).",
      },
      { status: 400 },
    );
  }

  const result = calcExp(body as ExpCalcInput);
  return NextResponse.json({ data: result });
}
