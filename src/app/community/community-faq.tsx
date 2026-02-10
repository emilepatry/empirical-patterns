"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const GENERAL_FAQ = [
  {
    id: "pbd",
    question:
      'What is meant by "privacy by design" in UI and product interfaces?',
    answer:
      "Privacy by design refers to integrating privacy considerations into design decisions from the earliest stages of a product or interface, rather than addressing them after implementation. In UI design, this often involves making data practices visible, understandable, and controllable for users.",
  },
  {
    id: "influence",
    question: "How do UI decisions influence user privacy outcomes?",
    answer:
      "Interface choices\u2014such as defaults, wording, layout, and interaction flow\u2014can significantly affect how users understand and engage with privacy controls. These decisions may influence consent quality, user trust, and the likelihood of unintended data disclosure.",
  },
  {
    id: "dark-patterns",
    question:
      "What are common pitfalls or dark patterns related to privacy?",
    answer:
      "Common pitfalls include unclear consent requests, hidden settings, misleading language, and friction-heavy opt-out flows. These patterns may undermine user autonomy and informed decision-making, even when legal requirements are technically met.",
  },
  {
    id: "balance",
    question:
      "How can designers balance usability, business goals, and privacy?",
    answer:
      "Balancing these factors often involves transparent communication, thoughtful defaults, and iterative testing. Privacy-respectful design does not preclude business objectives, but requires intentional tradeoff analysis and user-centred decision-making.",
  },
] as const;

const LIBRARY_FAQ = [
  {
    id: "validation",
    question: "How were the patterns selected and validated?",
    answer:
      "Patterns were selected through a review of regulatory guidance, existing design research, and empirically studied privacy-related UI practices. Where available, patterns are grounded in peer-reviewed research or regulatory interpretation. The library is intended as a design support resource rather than an exhaustive or prescriptive standard.",
  },
] as const;

export function CommunityFaq() {
  return (
    <Tabs defaultValue="general" className="max-w-2xl">
      <TabsList>
        <TabsTrigger value="general">Privacy UI design</TabsTrigger>
        <TabsTrigger value="library">Pattern library</TabsTrigger>
      </TabsList>

      <TabsContent value="general" className="mt-4">
        <p className="mb-4 text-sm text-muted-foreground">
          Common questions designers have about privacy in interface design,
          including principles, patterns, and design decision-making in
          real-world contexts.
        </p>
        <Accordion type="single" collapsible>
          {GENERAL_FAQ.map((item) => (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger className="text-left text-sm">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </TabsContent>

      <TabsContent value="library" className="mt-4">
        <p className="mb-4 text-sm text-muted-foreground">
          Questions specifically about the development and scope of the Privacy
          UI Pattern Library.
        </p>
        <Accordion type="single" collapsible>
          {LIBRARY_FAQ.map((item) => (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger className="text-left text-sm">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </TabsContent>
    </Tabs>
  );
}
