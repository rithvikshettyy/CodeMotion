"use client";

import Navbar from "@/components/landing/Navbar";
import Link from "next/link";

const sections = [
  {
    title: "1. Acceptance of Terms",
    content:
      "By accessing or using CodeMotion, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the service.",
  },
  {
    title: "2. Description of Service",
    content:
      "CodeMotion is an AI-powered platform that generates mathematical animations using natural language descriptions. The service uses Manim to render animations based on AI-generated code.",
  },
  {
    title: "3. User Accounts",
    content:
      "You may need to create an account to access certain features. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.",
  },
  {
    title: "4. Acceptable Use",
    content:
      "You agree to use CodeMotion only for lawful purposes. You must not use the service to generate content that is harmful, offensive, or violates any applicable laws or regulations.",
  },
  {
    title: "5. Intellectual Property",
    content:
      "Animations and content you create using CodeMotion belong to you. The CodeMotion platform, its code, and branding remain the property of the CodeMotion project contributors.",
  },
  {
    title: "6. Disclaimer of Warranties",
    content:
      'CodeMotion is provided "as is" without warranties of any kind, whether express or implied. We do not guarantee that the service will be uninterrupted, error-free, or that generated animations will meet your specific requirements.',
  },
  {
    title: "7. Limitation of Liability",
    content:
      "To the fullest extent permitted by law, CodeMotion and its contributors shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the service.",
  },
  {
    title: "8. Changes to Terms",
    content:
      "We reserve the right to modify these terms at any time. Continued use of the service after changes constitutes acceptance of the updated terms.",
  },
];

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto max-w-3xl px-6 pt-24 pb-16">
        <h1 className="text-3xl font-bold tracking-tight">Terms of Service</h1>
        <p className="text-muted-foreground mt-2">Last updated: June 2025</p>

        <div className="mt-10 space-y-8">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="text-lg font-semibold tracking-tight">
                {section.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed mt-2">
                {section.content}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-border/40 pt-6">
          <p className="text-sm text-muted-foreground">
            Questions about these terms?{" "}
            <Link
              href="/"
              className="underline underline-offset-4 hover:text-primary"
            >
              Contact us
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
