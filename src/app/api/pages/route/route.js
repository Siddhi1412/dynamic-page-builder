// src/app/api/pages/route.js

import { writeFile, readFile } from "fs/promises";
import { existsSync, mkdirSync } from "fs";
import path from "path";

const dataDir = path.join(process.cwd(), "src", "data");
const filePath = path.join(dataDir, "pages.json");

// POST: Create a new page
export async function POST(req) {
  try {
    const body = await req.json();
    console.log("BODY RECEIVED:", body);

    const { slug, components } = body;

    if (!slug || !components || !Array.isArray(components)) {
      return new Response(JSON.stringify({ error: "Invalid payload" }), {
        status: 400,
      });
    }

    if (!existsSync(dataDir)) {
      mkdirSync(dataDir, { recursive: true });
    }

    let pages = {};
    if (existsSync(filePath)) {
      const fileData = await readFile(filePath, "utf-8");
      pages = JSON.parse(fileData);
    }

    if (pages[slug]) {
      return new Response(JSON.stringify({ error: `Page '/${slug}' already exists.` }), {
        status: 409,
      });
    }

    pages[slug] = components;
    await writeFile(filePath, JSON.stringify(pages, null, 2));

    return new Response(JSON.stringify({ message: `Page '/${slug}' created.` }), {
      status: 200,
    });

  } catch (error) {
    console.error("POST error:", error);
    return new Response(JSON.stringify({ error: "Something went wrong." }), {
      status: 500,
    });
  }
}

// GET: Fetch a page by slug
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const slug = searchParams.get("slug");

    if (!slug) {
      return new Response(JSON.stringify({ error: "Slug is required." }), {
        status: 400,
      });
    }

    if (!existsSync(filePath)) {
      return new Response(JSON.stringify({ error: "No pages found." }), {
        status: 404,
      });
    }

    const fileData = await readFile(filePath, "utf-8");
    const pages = JSON.parse(fileData);

    if (!pages[slug]) {
      return new Response(JSON.stringify({ error: "Page not found." }), {
        status: 404,
      });
    }

    return new Response(JSON.stringify({ slug, components: pages[slug] }), {
      status: 200,
    });

  } catch (error) {
    console.error("GET error:", error);
    return new Response(JSON.stringify({ error: "Something went wrong." }), {
      status: 500,
    });
  }
}
