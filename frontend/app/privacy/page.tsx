"use client";

import Navbar from "@/components/landing/Navbar";
import Link from "next/link";

const sections = [
  {
    title: "1. Information We Collect",
    content:
      "When you create an account, we collect your email address and name. When you use the service, we store your animation prompts, generated code, and rendered videos to provide project history.",
  },
  {
    title: "2. How We Use Your Information",
    content:
      "We use your information to provide and improve the CodeMotion service, authenticate your identity, store your projects, and communicate important updates about the platform.",
  },
  {
    title: "3. Data Storage",
    content:
      "Your data is stored securely using Supabase, which provides database hosting and file storage. Rendered animation videos are stored in Supabase Storage and linked to your account.",
  },
  {
    title: "4. Third-Party Services",
    content:
      "CodeMotion integrates with third-party services including Google OAuth for authentication and Google Generative AI for code generation. These services have their own privacy policies that govern their use of your data.",
  },
  {
    title: "5. Data Security",
    content:
      "We take reasonable measures to protect your personal information. Authentication tokens are used to secure API requests, and passwords are handled through Supabase's authentication system.",
  },
  {
    title: "6. Your Rights",
    content:
      "You have the right to access, update, or delete your personal information. You can manage your account data through the dashboard or by contacting us directly.",
  },
  {
    title: "7. Cookies and Local Storage",
    content:
      "CodeMotion uses browser local storage to maintain your authentication session. We do not use tracking cookies or third-party analytics.",
  },
  {
    title: "8. Changes to This Policy",
    content:
      "We may update this privacy policy from time to time. We will notify users of any significant changes. Continued use of the service after changes constitutes acceptance of the updated policy.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto max-w-3xl px-6 pt-24 pb-16">
        <h1 className="text-3xl font-bold tracking-tight">Privacy Policy</h1>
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
            Questions about your privacy?{" "}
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
