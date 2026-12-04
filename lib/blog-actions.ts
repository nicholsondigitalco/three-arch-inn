"use server";

import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { revalidatePath } from "next/cache";

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  featured_image: string | null;
  published_at: string;
  created_at: string;
  updated_at: string;
};

export async function getBlogPosts(): Promise<BlogPost[]> {
  if (!isSupabaseConfigured()) {
    return [];
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .order("published_at", { ascending: false });

  if (error) {
    console.error("Error fetching blog posts:", error);
    return [];
  }

  return data || [];
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) {
    console.error("Error fetching blog post:", error);
    return null;
  }

  return data;
}

export async function createBlogPost(formData: FormData): Promise<{ success: boolean; error?: string }> {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Supabase is not configured. Add credentials to .env.local." };
  }

  const supabase = await createClient();
  
  const title = formData.get("title") as string;
  const excerpt = formData.get("excerpt") as string;
  const content = formData.get("content") as string;
  const featured_image = formData.get("featured_image") as string || null;
  const published_at = formData.get("published_at") as string || new Date().toISOString();
  
  // Generate slug from title
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  const { error } = await supabase.from("blog_posts").insert({
    slug,
    title,
    excerpt,
    content,
    featured_image,
    published_at,
  });

  if (error) {
    console.error("Error creating blog post:", error);
    return { success: false, error: error.message };
  }

  revalidatePath("/blog");
  return { success: true };
}

export async function updateBlogPost(id: string, formData: FormData): Promise<{ success: boolean; error?: string }> {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Supabase is not configured. Add credentials to .env.local." };
  }

  const supabase = await createClient();
  
  const title = formData.get("title") as string;
  const excerpt = formData.get("excerpt") as string;
  const content = formData.get("content") as string;
  const featured_image = formData.get("featured_image") as string || null;
  const published_at = formData.get("published_at") as string;
  
  // Generate slug from title
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  const updateData: Record<string, unknown> = {
    slug,
    title,
    excerpt,
    content,
    featured_image,
    updated_at: new Date().toISOString(),
  };

  if (published_at) {
    updateData.published_at = published_at;
  }

  const { error } = await supabase
    .from("blog_posts")
    .update(updateData)
    .eq("id", id);

  if (error) {
    console.error("Error updating blog post:", error);
    return { success: false, error: error.message };
  }

  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
  return { success: true };
}

export async function deleteBlogPost(id: string): Promise<{ success: boolean; error?: string }> {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Supabase is not configured. Add credentials to .env.local." };
  }

  const supabase = await createClient();
  
  const { error } = await supabase
    .from("blog_posts")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("Error deleting blog post:", error);
    return { success: false, error: error.message };
  }

  revalidatePath("/blog");
  return { success: true };
}
