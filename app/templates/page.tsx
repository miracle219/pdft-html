import Link from "next/link";
import { PageShell } from "@/components/layout/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { complianceTemplates } from "@/lib/mock-data/templates";

function statusVariant(status: string) {
  switch (status) {
    case "Active":
      return "success" as const;
    case "Draft":
      return "warning" as const;
    default:
      return "secondary" as const;
  }
}

export default function TemplatesPage() {
  return (
    <PageShell currentPath="/templates">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Compliance Templates
        </h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Select a versioned HTML template to populate with dynamic data. In
          production, templates would be uploaded, converted from PDF, reviewed,
          and published through a template management workflow.
        </p>
      </div>

      <div className="grid gap-4">
        {complianceTemplates.map((template) => (
          <Card key={template.id}>
            <CardHeader className="flex flex-row items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <CardTitle>{template.name}</CardTitle>
                  <Badge variant={statusVariant(template.status)}>
                    {template.status}
                  </Badge>
                </div>
                <CardDescription className="mt-2 max-w-3xl">
                  {template.description}
                </CardDescription>
              </div>
              <Button asChild>
                <Link href={template.generatePath}>Use Template</Link>
              </Button>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-6 text-sm text-slate-600">
              <div>
                <span className="font-medium text-slate-900">Version:</span>{" "}
                {template.version}
              </div>
              <div>
                <span className="font-medium text-slate-900">Last Updated:</span>{" "}
                {new Intl.DateTimeFormat("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                }).format(new Date(`${template.lastUpdated}T00:00:00`))}
              </div>
              <div>
                <span className="font-medium text-slate-900">Template ID:</span>{" "}
                {template.id}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
