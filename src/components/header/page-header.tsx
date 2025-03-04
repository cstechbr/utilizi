import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PageHeaderProps {
  title: string;
  description: string;
  showBackButton?: boolean;
}

export function PageHeader({
  title,
  description,
  showBackButton = true,
}: PageHeaderProps) {
  return (
    <div className="w-full bg-gradient-to-r from-green-400 to-green-600 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-row gap-2 justify-between items-center">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
            {title}
          </h1>
          <p className="text-green-100">{description}</p>
        </div>
        {showBackButton && (
          <Link
            href="/"
            className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-green-700 bg-white hover:bg-green-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar
          </Link>
        )}
      </div>
    </div>
  );
}
