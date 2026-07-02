import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { issues, courseType } = body;

    if (!issues || !Array.isArray(issues)) {
      return NextResponse.json(
        { error: "Invalid request: issues array required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.DEEPSEEK_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { advice: "AI建议功能未配置，请设置DEEPSEEK_API_KEY环境变量。继续坚持正确姿势训练！" }
      );
    }

    const client = new OpenAI({
      apiKey,
      baseURL: "https://api.deepseek.com/v1",
    });

    const issueDescriptions = issues
      .map((i: { type: string; message: string }) => `- ${i.message}`)
      .join("\n");

    const response = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content: `你是一个盆底肌训练姿势矫正助手。用户正在进行${courseType || "盆底肌训练"}，检测到以下姿势问题。请用中文给出简短、友好、具体的纠正建议（不超过100字）。`,
        },
        {
          role: "user",
          content: `检测到以下姿势问题：\n${issueDescriptions}\n\n请给出纠正建议。`,
        },
      ],
      max_tokens: 200,
      temperature: 0.7,
    });

    const advice = response.choices[0]?.message?.content || "请保持正确姿势，收腹挺胸，放松肩膀。";

    return NextResponse.json({ advice });
  } catch (error) {
    console.error("Posture advice error:", error);
    return NextResponse.json(
      { advice: "暂时无法获取AI建议，请继续保持正确姿势训练。" }
    );
  }
}
