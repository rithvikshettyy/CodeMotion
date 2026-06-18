"use client";

import Navbar from "@/components/landing/Navbar";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Code, Sparkles, Zap, Github } from "lucide-react";

const techStack = [
  {
    name: "Next.js",
    description: "React framework for the frontend",
    icon: Code,
  },
  {
    name: "FastAPI",
    description: "Python backend for AI and rendering",
    icon: Zap,
  },
  {
    name: "Manim",
    description: "Mathematical animation engine",
    icon: Sparkles,
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto max-w-4xl px-6 pt-24 pb-16">
        <h1 className="text-3xl font-bold tracking-tight">About CodeMotion</h1>
        <p className="text-muted-foreground mt-2 text-lg">
          AI-powered mathematical animation generation
        </p>

        <section className="mt-12 space-y-4">
          <h2 className="text-xl font-semibold tracking-tight">
            What is CodeMotion?
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            CodeMotion lets you create beautiful mathematical animations using
            natural language. Describe what you want to visualize, and our AI
            generates Manim code, renders it into high-quality video, and
            displays it in an interactive workspace — no coding required.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Whether you&apos;re a student exploring calculus, a teacher
            preparing lecture materials, or a content creator building
            explainers, CodeMotion turns your ideas into animations in seconds.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-xl font-semibold tracking-tight mb-6">
            Built With
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {techStack.map((tech) => (
              <div
                key={tech.name}
                className="rounded-lg border border-border/50 p-6 bg-muted/10"
              >
                <tech.icon className="h-8 w-8 text-primary mb-3" />
                <h3 className="font-semibold">{tech.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {tech.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 space-y-4">
          <h2 className="text-xl font-semibold tracking-tight">Open Source</h2>
          <p className="text-muted-foreground leading-relaxed">
            CodeMotion is open source and welcomes contributions. Whether
            it&apos;s fixing bugs, adding features, or improving documentation,
            we&apos;d love your help.
          </p>
          <div className="flex gap-4 mt-4">
            <Button asChild>
              <Link href="/">Get Started</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="mr-2 h-4 w-4" />
                View on GitHub
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
