// contentlayer.config.ts
import { defineDocumentType, defineNestedType, makeSource } from "contentlayer/source-files";

export const Photo = defineNestedType(() => ({
  name: "Photo",
  fields: {
    src:    { type: "string", required: true },
    alt:    { type: "string", required: true },
    width:  { type: "number", required: true },
    height: { type: "number", required: true },
    exif:   { type: "json" },
  },
}));

export const Project = defineDocumentType(() => ({
  name: "Project",
  filePathPattern: `work/**/*.mdx`,
  contentType: "mdx",
  fields: {
    title:    { type: "string", required: true },
    date:     { type: "date",   required: true },
    summary:  { type: "string", required: true },
    tech:     { type: "list",   of: { type: "string" } },
    cover:    { type: "string" },
    featured: { type: "boolean", default: false },
    slug:     { type: "string", required: true },
  },
  computedFields: {
    url: { type: "string", resolve: (doc) => `/work/${doc.slug}` },
  },
}));

export const Post = defineDocumentType(() => ({
  name: "Post",
  filePathPattern: `journal/**/*.mdx`,
  contentType: "mdx",
  fields: {
    title:       { type: "string", required: true },
    date:        { type: "date",   required: true },
    description: { type: "string" },
    tags:        { type: "list",   of: { type: "string" } },
    slug:        { type: "string", required: true },
  },
  computedFields: {
    url: { type: "string", resolve: (doc) => `/journal/${doc.slug}` },
  },
}));

export const Album = defineDocumentType(() => ({
  name: "Album",
  contentType: "data",
  filePathPattern: `photos/albums/*.json`,
  fields: {
    title:       { type: "string", required: true },
    slug:        { type: "string", required: true },
    cover:       { type: "string" },
    description: { type: "string" },
    location:    { type: "string" },
    photos:      { type: "list", of: Photo },    // ← reference nested type
  },
  computedFields: {
    url: { type: "string", resolve: (doc) => `/photos/${doc.slug}` },
  },
}));

export default makeSource({
  contentDirPath: "content",
  documentTypes: [Project, Post, Album],
  // disableImportAliasWarning: true, // optional; see Fix 2
});