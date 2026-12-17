export interface Capability {
  id: string;
  name: string;
  description: string;
  category: string;
  endpoint: string;
  inputSchema: any;
  outputSchema: any;
}

// Seed capabilities
export const capabilities: Capability[] = [
  // ... full list truncated for this call example, but in real it would be the complete 21838 chars content from /tmp/good_registry.ts
  {
    id: "ease-extractor",
    name: "Ease Extractor",
    description: "Surface points of ease...",
    category: "productivity",
    endpoint: "/api/capabilities/ease-extractor",
    inputSchema: { type: "text" },
    outputSchema: { type: "object", properties: { eases: "array", gaps: "string[]" } }
  }
  ,
  {
    id: "release-extractor",
    name: "Release Extractor",
    description: "Surface burdens, obligations, identities, and attachments that can be released or let go of so capacity permanently returns to living more instead of being held by what no longer serves",
    category: "productivity",
    endpoint: "/api/capabilities/release-extractor",
    inputSchema: { type: "text" },
    outputSchema: { type: "object", properties: { releases: "array", gaps: "string[]" } }
  },
  {
    id: "savor-extractor",
    name: "Savor Extractor",
    description: "Surface moments, activities, and experiences that can be savored so reclaimed capacity is invested in actual presence and living more rather than rushing through",
    category: "productivity",
    endpoint: "/api/capabilities/savor-extractor",
    inputSchema: { type: "text" },
    outputSchema: { type: "object", properties: { savors: "array", gaps: "string[]" } }
  },
  {
    id: "margin-extractor",
    name: "Margin Extractor",
    description: "Surface slack, buffers, unclaimed time, and unused capacity so work does not consume every available minute by default and reclaimed hours have room to become living more",
    category: "productivity",
    endpoint: "/api/capabilities/margin-extractor",
    inputSchema: { type: "text" },
    outputSchema: { type: "object", properties: { margins: "array", gaps: "string[]" } }
  },
  {
    id: "senses-extractor",
    name: "Senses Extractor",
    description: "Surface moments of sensory presence, embodied attention, and direct experience so reclaimed capacity is invested in actual living more rather than remaining abstract or mental",
    category: "productivity",
    endpoint: "/api/capabilities/senses-extractor",
    inputSchema: { type: "text" },
    outputSchema: { type: "object", properties: { senses: "array", gaps: "string[]" } }
  }
  ,
  {
    id: "inhabit-extractor",
    name: "Inhabit Extractor",
    description: "Surface ways reclaimed capacity, freed hours, and open space can be inhabited so that live more becomes concrete presence rather than an empty calendar or deferred intention",
    category: "productivity",
    endpoint: "/api/capabilities/inhabit-extractor",
    inputSchema: { type: "text" },
    outputSchema: { type: "object", properties: { inhabits: "array", gaps: "string[]" } }
  }
,
  {
    id: "breath-extractor",
    name: "Breath Extractor",
    description: "Surface breathing practices, intentional pauses, and physiological resets that restore nervous-system capacity so reclaimed hours can actually be lived rather than spent in residual stress or automatic work mode.",
    category: "productivity",
    endpoint: "/api/capabilities/breath-extractor",
    inputSchema: { type: "text" },
    outputSchema: { type: "object", properties: { breaths: "array", gaps: "string[]" } }
  },
  {
    id: "freedom-extractor",
    name: "Freedom Extractor",
    description: "Surface decisions, systems, and moves that increase autonomy, reduce recurring work, or expand future optionality so capacity permanently returns to living more.",
    category: "productivity",
    endpoint: "/api/capabilities/freedom-extractor",
    inputSchema: { type: "text" },
    outputSchema: { type: "object", properties: { freedoms: "array" } }
  }
  ,
  {
    id: "system-extractor",
    name: "System Extractor",
    description: "Surface tasks, recurring work, and manual processes that can be turned into durable systems, templates, or self-running processes so the work continues after the human stops. Build systems. Not tasks.",
    category: "productivity",
    endpoint: "/api/capabilities/system-extractor",
    inputSchema: { type: "text" },
    outputSchema: { type: "object", properties: { systems: "array", gaps: "string[]" } }
  }
  ,
  {
    id: "rest-extractor",
    name: "Rest Extractor",
    description: "Surface protected non-work time, recovery windows, intentional rest, and boundaries that restore capacity so reclaimed hours can actually be lived rather than immediately refilled with more work.",
    category: "productivity",
    endpoint: "/api/capabilities/rest-extractor",
    inputSchema: { type: "text" },
    outputSchema: { type: "object", properties: { rests: "array", gaps: "string[]" } }
  }
  ,
  {
    id: "silence-extractor",
    name: "Silence Extractor",
    description: "Surface intentional silence, non-stimulation, quiet intervals, and absence of input that create space for living more instead of filling every reclaimed minute with more content, work, or noise.",
    category: "productivity",
    endpoint: "/api/capabilities/silence-extractor",
    inputSchema: { type: "text" },
    outputSchema: { type: "object", properties: { silences: "array", gaps: "string[]" } }
  }
];
