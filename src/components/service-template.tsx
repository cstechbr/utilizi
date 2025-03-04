"use client"

import type React from "react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { InfoIcon } from "lucide-react"

interface ServiceTemplateProps {
  title: string
  description: string
  children: React.ReactNode
  instructions?: string
  examples?: React.ReactNode
  faqs?: { question: string; answer: string }[]
}

export function ServiceTemplate({ title, description, children, instructions, examples, faqs }: ServiceTemplateProps) {
  return (
    <div className="container mx-auto px-4 py-8 service-content">
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="text-2xl md:text-3xl">{title}</CardTitle>
          <CardDescription className="text-base md:text-lg">{description}</CardDescription>
        </CardHeader>
        <CardContent>
          {instructions && (
            <Alert className="mb-6">
              <InfoIcon className="h-4 w-4" />
              <AlertTitle>Instruções</AlertTitle>
              <AlertDescription>{instructions}</AlertDescription>
            </Alert>
          )}

          <div className="tool-container my-6">{children}</div>

          {(examples || faqs) && (
            <Tabs defaultValue="examples" className="mt-8">
              <TabsList>
                {examples && <TabsTrigger value="examples">Exemplos</TabsTrigger>}
                {faqs && <TabsTrigger value="faqs">Perguntas Frequentes</TabsTrigger>}
              </TabsList>

              {examples && (
                <TabsContent value="examples" className="mt-4">
                  <div className="space-y-4">{examples}</div>
                </TabsContent>
              )}

              {faqs && (
                <TabsContent value="faqs" className="mt-4">
                  <div className="space-y-6">
                    {faqs.map((faq, index) => (
                      <div key={index} className="border-b pb-4 last:border-b-0">
                        <h3 className="font-medium text-lg mb-2">{faq.question}</h3>
                        <p>{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              )}
            </Tabs>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

