"use client";
import { useMemo } from "react";
import { STAGES } from "@/data/stages";
import { COMPANY_QUESTIONS } from "@/data/company-questions";
import type { Problem } from "@/types";

export type SearchResult = {
  type: "problem" | "stage" | "company";
  id: string;
  title: string;
  subtitle?: string;
  href: string;
  difficulty?: string;
  color?: string;
};

export function useSearch(query: string): SearchResult[] {
  return useMemo(() => {
    if (!query || query.length < 2) return [];
    const q = query.toLowerCase();
    const results: SearchResult[] = [];

    // Search stages
    STAGES.forEach(stage => {
      if (stage.title.toLowerCase().includes(q) || stage.desc.toLowerCase().includes(q)) {
        results.push({
          type: "stage",
          id: `stage-${stage.id}`,
          title: stage.title,
          subtitle: `Stage ${stage.id} · ${stage.difficulty}`,
          href: `/stage/${stage.slug}`,
          color: stage.color,
        });
      }
      // Search problems inside stages
      stage.problems.forEach((p: Problem) => {
        if (
          p.title.toLowerCase().includes(q) ||
          p.tags?.some(t => t.toLowerCase().includes(q)) ||
          p.note?.toLowerCase().includes(q)
        ) {
          results.push({
            type: "problem",
            id: p.id,
            title: p.title,
            subtitle: `${stage.title} · ${p.platform}`,
            href: `/stage/${stage.slug}`,
            difficulty: p.difficulty,
            color: stage.color,
          });
        }
      });
    });

    // Search company questions
    COMPANY_QUESTIONS.forEach(q2 => {
      if (
        q2.title.toLowerCase().includes(q) ||
        q2.company.toLowerCase().includes(q) ||
        q2.topic.toLowerCase().includes(q)
      ) {
        results.push({
          type: "company",
          id: q2.id,
          title: q2.title,
          subtitle: `${q2.company} · ${q2.topic}`,
          href: "/company",
          difficulty: q2.difficulty,
        });
      }
    });

    return results.slice(0, 12);
  }, [query]);
}
