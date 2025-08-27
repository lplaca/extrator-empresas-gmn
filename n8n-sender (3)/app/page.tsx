"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { Loader2 } from "lucide-react"

export default function HomePage() {
  const [text, setText] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [webhookResponse, setWebhookResponse] = useState<any>(null)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!text.trim()) {
      toast({
        title: "Erro",
        description: "Por favor, digite algum texto antes de enviar.",
        variant: "destructive",
        className: "bg-red-600 text-white border-red-600",
      })
      return
    }

    setIsLoading(true)
    setWebhookResponse(null)

    try {
      const response = await fetch("/api/send-to-n8n", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      })

      if (response.ok) {
        const result = await response.json()
        setWebhookResponse(result.data)

        toast({
          title: "Sucesso!",
          description: "Texto enviado para o n8n com sucesso.",
        })
        setText("")
      } else {
        throw new Error("Erro ao enviar")
      }
    } catch (error) {
      toast({
        title: "Erro",
        description: "Falha ao enviar o texto. Tente novamente.",
        variant: "destructive",
        className: "bg-red-600 text-white border-red-600",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800" />

      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-emerald-500/5 rounded-full blur-2xl animate-pulse delay-500" />
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="w-full max-w-2xl relative z-10 space-y-6">
        <Card className="bg-slate-900/80 backdrop-blur-sm border-slate-700/50 shadow-2xl shadow-teal-500/10">
          <CardHeader className="text-center">
            <CardTitle className="text-slate-100">Onde vamos prospectar agora?</CardTitle>
            <CardDescription className="text-slate-400">
              Digite aqui o nicho e a localização para começarmos o fluxo de extração de empresas.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Textarea
                  placeholder="Digite seu texto aqui..."
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  rows={4}
                  className="resize-none bg-slate-800/50 border-slate-600/50 text-slate-100 placeholder:text-slate-400 focus:border-teal-500/50 focus:ring-teal-500/20"
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white shadow-lg shadow-teal-500/25 transition-all duration-200"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  "Enviar"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {webhookResponse && (
          <Card className="bg-slate-900/80 backdrop-blur-sm border-slate-700/50 shadow-2xl shadow-teal-500/10">
            <CardHeader>
              <CardTitle className="text-slate-100">Resposta do N8N</CardTitle>
              <CardDescription className="text-slate-400">Resultado do processamento do webhook</CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="bg-slate-800/50 border border-slate-600/50 rounded-lg p-4 text-slate-100 text-sm overflow-auto max-h-96">
                {JSON.stringify(webhookResponse, null, 2)}
              </pre>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
