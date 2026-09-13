"use client";

import { useState, useEffect, useTransition } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Pencil, Trash2, Plus, X, Lock, Eye, EyeOff, ExternalLink } from "lucide-react";
import Link from "next/link";
import {
  getBlogPosts,
  createBlogPost,
  updateBlogPost,
  deleteBlogPost,
  type BlogPost,
} from "@/lib/blog-actions";
import {
  BlogEditor,
  ContentBlock,
  blocksToContent,
  contentToBlocks,
} from "@/components/blog-editor";

const ADMIN_PASSWORD = "Ndco365!";

export default function BlogAdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    if (isAuthenticated) {
      loadPosts();
    }
  }, [isAuthenticated]);

  const loadPosts = async () => {
    const data = await getBlogPosts();
    setPosts(data);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setPasswordError("");
    } else {
      setPasswordError("Incorrect password");
    }
  };

  const handleCreate = async (data: {
    title: string;
    excerpt: string;
    featured_image: string;
    content: ContentBlock[];
    published_at: string;
  }) => {
    startTransition(async () => {
      const formData = new FormData();
      formData.set("title", data.title);
      formData.set("excerpt", data.excerpt);
      formData.set("featured_image", data.featured_image);
      formData.set("content", JSON.stringify(data.content));
      formData.set("published_at", data.published_at);

      const result = await createBlogPost(formData);
      if (result.success) {
        setMessage({ type: "success", text: "Blog post created successfully!" });
        setIsCreating(false);
        loadPosts();
      } else {
        setMessage({ type: "error", text: result.error || "Failed to create post" });
      }
      setTimeout(() => setMessage(null), 3000);
    });
  };

  const handleUpdate = async (data: {
    title: string;
    excerpt: string;
    featured_image: string;
    content: ContentBlock[];
    published_at: string;
  }) => {
    if (!editingPost) return;
    startTransition(async () => {
      const formData = new FormData();
      formData.set("title", data.title);
      formData.set("excerpt", data.excerpt);
      formData.set("featured_image", data.featured_image);
      formData.set("content", JSON.stringify(data.content));
      formData.set("published_at", data.published_at);

      const result = await updateBlogPost(editingPost.id, formData);
      if (result.success) {
        setMessage({ type: "success", text: "Blog post updated successfully!" });
        setEditingPost(null);
        loadPosts();
      } else {
        setMessage({ type: "error", text: result.error || "Failed to update post" });
      }
      setTimeout(() => setMessage(null), 3000);
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this post? This action cannot be undone.")) return;
    startTransition(async () => {
      const result = await deleteBlogPost(id);
      if (result.success) {
        setMessage({ type: "success", text: "Blog post deleted successfully!" });
        loadPosts();
      } else {
        setMessage({ type: "error", text: result.error || "Failed to delete post" });
      }
      setTimeout(() => setMessage(null), 3000);
    });
  };

  if (!isAuthenticated) {
    return (
      <>
        <Header />
        <main className="pt-24 pb-20 min-h-screen bg-background flex items-center justify-center">
          <div className="max-w-md w-full mx-auto px-6">
            <div className="bg-card border border-border rounded-sm p-8">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lock className="w-8 h-8 text-muted-foreground" />
                </div>
                <h1 className="font-serif text-2xl text-foreground mb-2">
                  Blog Admin
                </h1>
                <p className="text-sm text-muted-foreground">
                  Enter the admin password to continue
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {passwordError && (
                  <p className="text-sm text-red-500">{passwordError}</p>
                )}
                <Button type="submit" className="w-full">
                  Access Admin
                </Button>
              </form>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="pt-24 pb-20 min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-serif text-3xl text-foreground mb-2">Blog Admin</h1>
              <p className="text-muted-foreground">Manage your blog posts</p>
            </div>
            <div className="flex gap-3">
              <Button
                onClick={() => {
                  setIsCreating(true);
                  setEditingPost(null);
                }}
                disabled={isCreating}
              >
                <Plus className="w-4 h-4 mr-2" />
                New Post
              </Button>
              <Button variant="outline" onClick={() => setIsAuthenticated(false)}>
                Logout
              </Button>
            </div>
          </div>

          {message && (
            <div
              className={`p-4 rounded-sm mb-6 ${
                message.type === "success"
                  ? "bg-green-50 text-green-800 border border-green-200"
                  : "bg-red-50 text-red-800 border border-red-200"
              }`}
            >
              {message.text}
            </div>
          )}

          {/* Create/Edit Form */}
          {(isCreating || editingPost) && (
            <Card className="mb-8">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="font-serif text-xl">
                  {isCreating ? "Create New Post" : "Edit Post"}
                </CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setIsCreating(false);
                    setEditingPost(null);
                  }}
                >
                  <X className="w-4 h-4" />
                </Button>
              </CardHeader>
              <CardContent>
                <BlogEditor
                  initialTitle={editingPost?.title || ""}
                  initialExcerpt={editingPost?.excerpt || ""}
                  initialFeaturedImage={editingPost?.featured_image || ""}
                  initialContent={editingPost ? contentToBlocks(editingPost.content) : []}
                  initialPublishedAt={editingPost?.published_at || ""}
                  onSubmit={isCreating ? handleCreate : handleUpdate}
                  submitLabel={isCreating ? "Create Post" : "Update Post"}
                  isPending={isPending}
                  onCancel={() => {
                    setIsCreating(false);
                    setEditingPost(null);
                  }}
                />
              </CardContent>
            </Card>
          )}

          {/* Posts List */}
          <div className="space-y-4">
            <h2 className="font-medium text-foreground">All Posts ({posts.length})</h2>
            {posts.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <p className="text-muted-foreground mb-4">
                    No blog posts yet. Create your first post!
                  </p>
                  <Button onClick={() => setIsCreating(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Create First Post
                  </Button>
                </CardContent>
              </Card>
            ) : (
              posts.map((post) => (
                <Card key={post.id}>
                  <CardContent className="flex items-center justify-between py-4">
                    <div className="flex-1 min-w-0 mr-4">
                      <h3 className="font-medium text-foreground truncate">{post.title}</h3>
                      <p className="text-sm text-muted-foreground truncate">{post.excerpt}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Published: {new Date(post.published_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/blog/${post.slug}`} target="_blank">
                          <ExternalLink className="w-4 h-4" />
                        </Link>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setEditingPost(post);
                          setIsCreating(false);
                        }}
                        disabled={isPending}
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(post.id)}
                        disabled={isPending}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
