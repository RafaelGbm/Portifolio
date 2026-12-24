import { defineField, defineType } from "sanity";

const order = defineField({ name: "order", title: "Ordem", type: "number", initialValue: 100 });

export const profile = defineType({
  name: "profile",
  title: "Perfil",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "role", type: "string" }),
    defineField({ name: "location", type: "string" }),
    defineField({ name: "status", type: "string", description: "ex.: open_to_work" }),
    defineField({ name: "bio", type: "text", rows: 5, description: "Use {semestre} e {idade} para valores calculados automaticamente." }),
    defineField({ name: "email", type: "string" }),
    defineField({ name: "phone", type: "string" }),
    defineField({ name: "github", type: "url" }),
    defineField({ name: "linkedin", type: "url" }),
    defineField({ name: "languages", type: "string" }),
    defineField({ name: "education", type: "string" }),
    defineField({
      name: "stats",
      type: "array",
      of: [{ type: "object", fields: [{ name: "value", type: "string" }, { name: "label", type: "string" }] }],
    }),
  ],
});

export const project = defineType({
  name: "project",
  title: "Projeto",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (r) => r.required() }),
    defineField({ name: "description", type: "text", rows: 5, validation: (r) => r.required() }),
    defineField({ name: "image", type: "image", options: { hotspot: true } }),
    defineField({ name: "mockup", type: "boolean", description: "Imagem é um mockup de celular (object-contain)", initialValue: false }),
    defineField({ name: "featured", type: "boolean", initialValue: false }),
    defineField({ name: "tags", type: "array", of: [{ type: "string" }], options: { layout: "tags" } }),
    defineField({ name: "accent", title: "Cor de destaque", type: "string", description: "Hex, ex.: #a855f7",
      validation: (r) => r.regex(/^#[0-9a-fA-F]{6}$/, { name: "hex" }) }),
    defineField({ name: "github", type: "url" }),
    defineField({ name: "site", type: "url" }),
    order,
  ],
  orderings: [{ title: "Ordem", name: "order", by: [{ field: "order", direction: "asc" }] }],
});

export const skill = defineType({
  name: "skill",
  title: "Skill",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "description", type: "string" }),
    defineField({ name: "icon", type: "image" }),
    order,
  ],
});

export const certification = defineType({
  name: "certification",
  title: "Certificação",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "institution", type: "string" }),
    defineField({ name: "year", type: "string" }),
    defineField({ name: "description", type: "text", rows: 3 }),
    order,
  ],
});

export const experience = defineType({
  name: "experience",
  title: "Experiência",
  type: "document",
  fields: [
    defineField({ name: "role", type: "string", validation: (r) => r.required() }),
    defineField({ name: "company", type: "string", validation: (r) => r.required() }),
    defineField({ name: "period", type: "string", description: "ex.: Out 2022 – Set 2023, ou Atual" }),
    defineField({ name: "place", type: "string" }),
    defineField({ name: "description", type: "text", rows: 3 }),
    defineField({ name: "current", type: "boolean", initialValue: false }),
    defineField({ name: "kind", type: "string", options: { list: [{ title: "Tecnologia / estudo", value: "tech" }, { title: "Experiência anterior", value: "pre" }] }, initialValue: "pre" }),
    order,
  ],
});

export const schemaTypes = [profile, project, skill, certification, experience];
