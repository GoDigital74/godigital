import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./src/sanity/schema";
import { importTool } from "./src/sanity/import/ImportTool";

export default defineConfig({
  basePath: "/studio",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  title: "Go Digital Admin",
  plugins: [structureTool(), importTool()],
  schema: {
    types: schemaTypes,
  },
});
