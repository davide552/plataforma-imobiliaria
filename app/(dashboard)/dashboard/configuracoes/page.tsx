import { DashboardHeader } from "@/components/layout/dashboard-header";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const settingsSections = [
  {
    title: "Dados da Imobiliária",
    description: "Nome, CNPJ, logo, endereço e contato",
  },
  {
    title: "Usuários e Permissões",
    description: "Corretores, gerentes, financeiro e níveis de acesso",
  },
  {
    title: "Modelos de Contrato",
    description: "Templates para locação, venda e vistoria",
  },
  {
    title: "Integrações",
    description: "Portais imobiliários, WhatsApp, e-mail e assinatura digital",
  },
  {
    title: "Financeiro",
    description: "Contas bancárias, índices de reajuste e comissões",
  },
  {
    title: "Portal Público",
    description: "Personalização do site, domínio e SEO",
  },
];

export default function ConfiguracoesPage() {
  return (
    <>
      <DashboardHeader
        title="Configurações"
        description="Configurações gerais da plataforma"
      />
      <div className="flex-1 overflow-auto p-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {settingsSections.map((section) => (
            <Card
              key={section.title}
              className="cursor-pointer transition-shadow hover:shadow-md"
            >
              <CardHeader>
                <h3 className="font-semibold text-zinc-900">{section.title}</h3>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-zinc-500">{section.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
