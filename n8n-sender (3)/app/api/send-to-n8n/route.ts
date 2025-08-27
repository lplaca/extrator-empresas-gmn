import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json()

    if (!text) {
      return NextResponse.json({ error: "Texto é obrigatório" }, { status: 400 })
    }

    const n8nWebhookUrl = "https://ondelta-n8n-webhook.0fseke.easypanel.host/webhook/extrator-empresas"

    const response = await fetch(n8nWebhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text,
        timestamp: new Date().toISOString(),
      }),
    })

    if (!response.ok) {
      throw new Error("Falha ao enviar para n8n")
    }

    const n8nResponse = await response.json()
    return NextResponse.json({ success: true, data: n8nResponse })
  } catch (error) {
    console.error("Erro ao enviar para n8n:", error)
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 })
  }
}
