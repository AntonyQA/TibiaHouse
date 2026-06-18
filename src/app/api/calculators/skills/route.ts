import { NextResponse } from "next/server";
import { calcSkill, type SkillCalcInput } from "@/lib/skills";

export async function POST(req: Request) {
  let body: Partial<SkillCalcInput>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido." }, { status: 400 });
  }

  if (
    !body.skill ||
    !body.vocation ||
    typeof body.currentSkill !== "number" ||
    typeof body.targetSkill !== "number"
  ) {
    return NextResponse.json(
      {
        error:
          "Campos obrigatórios: skill, vocation, currentSkill, targetSkill.",
      },
      { status: 400 },
    );
  }

  const result = calcSkill(body as SkillCalcInput);
  return NextResponse.json({ data: result });
}
