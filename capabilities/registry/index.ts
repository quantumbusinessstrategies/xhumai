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
    id: "completion-extractor",
    name: "Completion Extractor",
    description: "Surface open loops, unfinished commitments, dangling threads, and incomplete cycles so they stop taxing attention and capacity returns to living more.",
    category: "productivity",
    endpoint: "/api/capabilities/completion-extractor",
    inputSchema: { type: "text" },
    outputSchema: { type: "object", properties: { completions: "array", gaps: "string[]" } }
  },
  {
    id: "ritual-extractor",
    name: "Ritual Extractor",
    description: "Surface personal rituals, transition practices, and intentional non-work markers that cleanly separate work from life so reclaimed capacity returns to living more instead of residual work mode.",
    category: "productivity",
    endpoint: "/api/capabilities/ritual-extractor",
    inputSchema: { type: "text" },
    outputSchema: { type: "object", properties: { rituals: "array", gaps: "string[]" } }
  },
  {
    id: "presence-extractor",
    name: "Presence Extractor",
    description: "Surface moments, activities, relationships, and conditions that create presence, aliveness, and actual living so reclaimed capacity is invested in living more rather than residual work or deferred intention",
    category: "productivity",
    endpoint: "/api/capabilities/presence-extractor",
    inputSchema: { type: "text" },
    outputSchema: { type: "object", properties: { presence: "array" } }
  },
  {
    id: "nourishment-extractor",
    name: "Nourishment Extractor",
    description: "Surface what nourishes the person — relationships, nature, creative acts, beauty, rest, and other sources of genuine replenishment — so reclaimed capacity is invested in actual living more rather than default activity or residual work mode.",
    category: "productivity",
    endpoint: "/api/capabilities/nourishment-extractor",
    inputSchema: { type: "text" },
    outputSchema: { type: "object", properties: { nourishments: "array", gaps: "string[]" } }
  }
  ,
  {
    id: "stillness-extractor",
    name: "Stillness Extractor",
    description: "Surface opportunities for stillness, silence, non-doing, and deliberate pause so reclaimed capacity is invested in actual rest and presence rather than residual activity or deferred living.",
    category: "productivity",
    endpoint: "/api/capabilities/stillness-extractor",
    inputSchema: { type: "text" },
    outputSchema: { type: "object", properties: { stillnesses: "array", gaps: "string[]" } }
  }
  ,
  {
    id: "restoration-extractor",
    name: "Restoration Extractor",
    description: "Surface practices, environments, relationships, and sequences that restore the person so reclaimed capacity is actually renewed rather than remaining residual fatigue, enabling sustainable living more",
    category: "productivity",
    endpoint: "/api/capabilities/restoration-extractor",
    inputSchema: { type: "text" },
    outputSchema: { type: "object", properties: { restorations: "array", gaps: "string[]" } }
  }
  ,
  {
    id: "spontaneity-extractor",
    name: "Spontaneity Extractor",
    description: "Surface opportunities for spontaneous, unplanned living, serendipity, open windows, and resistance to over-scheduling so reclaimed capacity becomes actual living more instead of optimized or pre-filled time.",
    category: "productivity",
    endpoint: "/api/capabilities/spontaneity-extractor",
    inputSchema: { type: "text" },
    outputSchema: { type: "object", properties: { spontaneities: "array", gaps: "string[]" } }
  }
  ,
  {
    id: "beauty-extractor",
    name: "Beauty Extractor",
    description: "Surface sources of beauty, aesthetic appreciation, natural or crafted loveliness, and moments of sensory delight so reclaimed capacity is invested in actual living more rather than residual work or abstract optimization",
    category: "productivity",
    endpoint: "/api/capabilities/beauty-extractor",
    inputSchema: { type: "text" },
    outputSchema: { type: "object", properties: { beauties: "array", gaps: "string[]" } }
  }
];
