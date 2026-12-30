import { ServicePrivacyNotice } from "@/components/service-privacy-notice"

export default function ServicosLayout({ children }: { children: React.ReactNode }) {
  return <>{children}<ServicePrivacyNotice /></>
}
