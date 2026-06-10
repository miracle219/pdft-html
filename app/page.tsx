import Link from "next/link";
import { ArrowRight, FileCheck2, FileOutput, FormInput, LayoutTemplate } from "lucide-react";
import { PageShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const workflowSteps = [
  {
    title: "Template",
    description: "Start from a versioned compliance HTML template converted from an existing PDF/form.",
    icon: LayoutTemplate,
  },
  {
    title: "Dynamic Data",
    description: "Populate fields from a form, CRM, or API payload with validated business data.",
    icon: FormInput,
  },
  {
    title: "Preview",
    description: "Review a live HTML document preview before exporting the final artifact.",
    icon: FileCheck2,
  },
  {
    title: "Generate PDF",
    description: "Convert the populated HTML into a print-ready letter-size PDF for download.",
    icon: FileOutput,
  },
];

export default function HomePage() {
  return (
    <PageShell currentPath="/">
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="grid lg:grid-cols-2">
          <div className="p-8 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
              PDF Compliance Automation Demo
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Template → Dynamic Data → Preview → Generate PDF
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-8 text-slate-600">
              This demo shows how an existing compliance PDF can become a reusable
              HTML template, be filled with dynamic data, previewed in the browser,
              and exported as a polished PDF document.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/templates">
                  Start Demo
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/history">View Mock History</Link>
              </Button>
            </div>
          </div>
          <div className="bg-slate-900 p-8 text-white sm:p-10">
            <h2 className="text-lg font-semibold">What this proves</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-200">
              <li>• Existing compliance forms can be converted into maintainable HTML templates.</li>
              <li>• Dynamic field mapping supports real onboarding and audit workflows.</li>
              <li>• Live preview and PDF output can share the same rendering pipeline.</li>
              <li>• The architecture is ready to connect to CRM, storage, and audit systems.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {workflowSteps.map((step) => (
          <Card key={step.title}>
            <CardHeader>
              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-900">
                <step.icon className="h-5 w-5" />
              </div>
              <CardTitle>{step.title}</CardTitle>
              <CardDescription>{step.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>

      <section className="mt-10">
        <Card>
          <CardHeader>
            <CardTitle>Demo Workflow</CardTitle>
            <CardDescription>
              Follow these steps to experience the end-to-end compliance document flow.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ol className="space-y-3 text-sm text-slate-700">
              <li>1. Open the template library and choose Vendor Compliance Certificate.</li>
              <li>2. Fill or adjust the dynamic form fields and checklist items.</li>
              <li>3. Confirm the live HTML preview matches your expectations.</li>
              <li>4. Click Generate PDF to download the populated compliance document.</li>
            </ol>
          </CardContent>
        </Card>
      </section>
    </PageShell>
  );
}
