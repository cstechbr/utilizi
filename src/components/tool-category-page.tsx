import { CardServico } from "@/components/card-servico"
import { PageHeader } from "@/components/header/page-header"

interface ToolCategoryPageProps {
  title: string
  description: string
  tools: { title: string; link: string }[]
}

export function ToolCategoryPage({ title, description, tools }: ToolCategoryPageProps) {
  return (
    <div className="w-full min-h-screen">
      <PageHeader title={title} description={description} showBackButton />
      <div className="container mx-auto py-8 px-4">
        <h2 className="sr-only">Ferramentas de {title.toLowerCase()}</h2>
        <div className="flex h-full w-full flex-wrap gap-4 p-2 justify-center items-center my-4">
          {tools.map((tool) => (
            <CardServico key={tool.link} link={tool.link} titulo={tool.title} />
          ))}
        </div>
      </div>
    </div>
  )
}
