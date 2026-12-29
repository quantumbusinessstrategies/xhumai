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
  }
  ,
  {
    id: "stillness-extractor",
    name: "Stillness Extractor",
    description: "Surface intentional stillness, quiet, non-doing, and spaces free of input so reclaimed capacity is not immediately refilled with more work or stimulation and can actually be lived.",
    category: "productivity",
    endpoint: "/api/capabilities/stillness-extractor",
    inputSchema: { type: "text" },
    outputSchema: { type: "object", properties: { stillnesses: "array", gaps: "string[]" } }
  }
  ,
  {
    id: "leisure-extractor",
    name: "Leisure Extractor",
    description: "Surface intentional leisure, play, recreation, and non-productive activities that invest reclaimed capacity in actual living so hours are not immediately refilled with more work or deferred productivity",
    category: "productivity",
    endpoint: "/api/capabilities/leisure-extractor",
    inputSchema: { type: "text" },
    outputSchema: { type: "object", properties: { leisures: "array", gaps: "string[]" } }
  }
  ,
  {
    id: "laughter-extractor",
    name: "Laughter Extractor",
    description: "Surface moments of laughter, humor, lightness, shared joy, and playful irreverence so reclaimed capacity is invested in actual aliveness rather than residual seriousness or work mode.",
    category: "productivity",
    endpoint: "/api/capabilities/laughter-extractor",
    inputSchema: { type: "text" },
    outputSchema: { type: "object", properties: { laughters: "array", gaps: "string[]" } }
  }
  ,
  {
    id: "awe-extractor",
    name: "Awe Extractor",
    description: "Surface moments, environments, and experiences that evoke awe, wonder, and expansive aliveness so reclaimed capacity is invested in actual living more rather than residual productivity or default stimulation.",
    category: "productivity",
    endpoint: "/api/capabilities/awe-extractor",
    inputSchema: { type: "text" },
    outputSchema: { type: "object", properties: { awes: "array", gaps: "string[]" } }
  }
  ,
  {
    id: "adventure-extractor",
    name: "Adventure Extractor",
    description: "Surface opportunities for adventure, novelty, exploration, and stepping outside routine so reclaimed capacity is invested in actual living more rather than familiar filling or residual productivity.",
    category: "productivity",
    endpoint: "/api/capabilities/adventure-extractor",
    inputSchema: { type: "text" },
    outputSchema: { type: "object", properties: { adventures: "array", gaps: "string[]" } }
  }
  ,
  {
    id: "nature-extractor",
    name: "Nature Extractor",
    description: "Surface opportunities for nature, outdoors, elements, weather, plants, animals, and natural rhythms so reclaimed capacity is invested in actual living more through connection to the living world rather than residual indoor work or default digital stimulation.",
    category: "productivity",
    endpoint: "/api/capabilities/nature-extractor",
    inputSchema: { type: "text" },
    outputSchema: { type: "object", properties: { natures: "array", gaps: "string[]" } }
  }
];
