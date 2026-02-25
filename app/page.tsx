import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-navy text-cream py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <Badge className="mb-4 bg-gold text-navy hover:bg-gold/90">
            TLH Starter Template
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            True Legacy Homes
          </h1>
          <p className="text-xl text-cream/80 mb-8 max-w-2xl mx-auto">
            Production-ready Next.js template with Supabase Auth, shadcn/ui,
            Sentry monitoring, and PostHog analytics.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button size="lg" className="bg-gold text-navy hover:bg-gold/90">
              Get Started
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-cream text-cream hover:bg-cream/10"
            >
              Documentation
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-cream">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center text-navy mb-12">
            Built-in Features
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              title="Next.js 14+"
              description="App Router, Server Components, and TypeScript out of the box."
              icon="⚡"
            />
            <FeatureCard
              title="Supabase Auth"
              description="Microsoft SSO ready with @supabase/ssr. No legacy auth-helpers."
              icon="🔐"
            />
            <FeatureCard
              title="shadcn/ui"
              description="Beautiful, accessible components. Button, Card, Table, Input, Select, Dialog, Badge."
              icon="🎨"
            />
            <FeatureCard
              title="Sentry"
              description="Error monitoring with source maps and session replay."
              icon="🐛"
            />
            <FeatureCard
              title="PostHog"
              description="Product analytics, feature flags, and session recording."
              icon="📊"
            />
            <FeatureCard
              title="CI/CD"
              description="GitHub Actions workflow for tests and Vercel deployment."
              icon="🚀"
            />
          </div>
        </div>
      </section>

      {/* Brand Colors Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center text-navy mb-12">
            TLH Brand Colors
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <ColorCard name="Navy" hex="#1e3a5f" className="bg-navy text-cream" />
            <ColorCard name="Gold" hex="#c9a227" className="bg-gold text-navy" />
            <ColorCard name="Cream" hex="#f5f0e8" className="bg-cream text-navy border border-navy/20" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy text-cream py-8 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <p className="text-cream/60">
            &copy; {new Date().getFullYear()} True Legacy Homes. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}

function FeatureCard({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: string;
}) {
  return (
    <Card className="border-navy/10 hover:border-gold/50 transition-colors">
      <CardHeader>
        <div className="text-4xl mb-2">{icon}</div>
        <CardTitle className="text-navy">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-navy/70">{description}</CardDescription>
      </CardContent>
    </Card>
  );
}

function ColorCard({
  name,
  hex,
  className,
}: {
  name: string;
  hex: string;
  className: string;
}) {
  return (
    <div className={`rounded-lg p-6 text-center ${className}`}>
      <div className="text-2xl font-bold mb-2">{name}</div>
      <div className="font-mono text-sm opacity-80">{hex}</div>
    </div>
  );
}
