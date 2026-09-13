"use client";

import { useState, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import {
  Heading1,
  Heading2,
  Type,
  ImageIcon,
  GripVertical,
  Trash2,
  Plus,
  Calendar,
  Upload,
  Loader2,
  X,
} from "lucide-react";

export type BlockType = "heading1" | "heading2" | "paragraph" | "image";

export type ContentBlock = {
  id: string;
  type: BlockType;
  content: string;
};

type BlogEditorProps = {
  initialTitle?: string;
  initialExcerpt?: string;
  initialFeaturedImage?: string;
  initialContent?: ContentBlock[];
  initialPublishedAt?: string;
  onSubmit: (data: {
    title: string;
    excerpt: string;
    featured_image: string;
    content: ContentBlock[];
    published_at: string;
  }) => void;
  submitLabel: string;
  isPending: boolean;
  onCancel: () => void;
};

const BLOCK_TYPES: { type: BlockType; label: string; icon: React.ReactNode }[] = [
  { type: "heading1", label: "Heading 1", icon: <Heading1 className="w-4 h-4" /> },
  { type: "heading2", label: "Heading 2", icon: <Heading2 className="w-4 h-4" /> },
  { type: "paragraph", label: "Paragraph", icon: <Type className="w-4 h-4" /> },
  { type: "image", label: "Image", icon: <ImageIcon className="w-4 h-4" /> },
];

function generateId() {
  return Math.random().toString(36).substring(2, 9);
}

// Image Uploader Component
function ImageUploader({
  value,
  onChange,
  label = "Upload Image",
}: {
  value: string;
  onChange: (url: string) => void;
  label?: string;
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const uploadFile = async (file: File) => {
    setIsUploading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Upload failed");
      }

      onChange(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setIsUploading(false);
    }
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      uploadFile(file);
    } else {
      setError("Please drop an image file");
    }
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      uploadFile(file);
    }
  };

  const handleRemove = () => {
    onChange("");
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  if (value) {
    return (
      <div className="relative">
        <div className="relative aspect-video bg-muted rounded-sm overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt="Uploaded"
            className="object-cover w-full h-full"
          />
          <Button
            type="button"
            variant="destructive"
            size="icon"
            className="absolute top-2 right-2 h-8 w-8"
            onClick={handleRemove}
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-1 truncate">{value}</p>
      </div>
    );
  }

  return (
    <div>
      <div
        className={`border-2 border-dashed rounded-sm p-6 text-center transition-colors cursor-pointer ${
          isDragging
            ? "border-primary bg-primary/5"
            : "border-border hover:border-primary/50"
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/gif,image/webp"
          className="hidden"
          onChange={handleFileSelect}
        />
        {isUploading ? (
          <div className="flex flex-col items-center gap-2">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <p className="text-sm text-muted-foreground">Uploading...</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <Upload className="w-8 h-8 text-muted-foreground" />
            <p className="text-sm font-medium">{label}</p>
            <p className="text-xs text-muted-foreground">
              Drag and drop or click to browse
            </p>
            <p className="text-xs text-muted-foreground">
              JPEG, PNG, GIF, WebP (max 5MB)
            </p>
          </div>
        )}
      </div>
      {error && <p className="text-xs text-destructive mt-1">{error}</p>}
    </div>
  );
}

export function BlogEditor({
  initialTitle = "",
  initialExcerpt = "",
  initialFeaturedImage = "",
  initialContent = [],
  initialPublishedAt = new Date().toISOString().split("T")[0],
  onSubmit,
  submitLabel,
  isPending,
  onCancel,
}: BlogEditorProps) {
  const [title, setTitle] = useState(initialTitle);
  const [excerpt, setExcerpt] = useState(initialExcerpt);
  const [featuredImage, setFeaturedImage] = useState(initialFeaturedImage);
  const [publishedAt, setPublishedAt] = useState(
    initialPublishedAt ? initialPublishedAt.split("T")[0] : new Date().toISOString().split("T")[0]
  );
  const [blocks, setBlocks] = useState<ContentBlock[]>(
    initialContent.length > 0 ? initialContent : []
  );
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const dropZoneRef = useRef<HTMLDivElement>(null);

  const addBlock = (type: BlockType) => {
    const newBlock: ContentBlock = {
      id: generateId(),
      type,
      content: "",
    };
    setBlocks([...blocks, newBlock]);
  };

  const updateBlock = (id: string, content: string) => {
    setBlocks(blocks.map((block) => (block.id === id ? { ...block, content } : block)));
  };

  const removeBlock = (id: string) => {
    setBlocks(blocks.filter((block) => block.id !== id));
  };

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", index.toString());
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setDragOverIndex(index);
  };

  const handleDragLeave = () => {
    setDragOverIndex(null);
  };

  const handleDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === targetIndex) {
      setDraggedIndex(null);
      setDragOverIndex(null);
      return;
    }

    const newBlocks = [...blocks];
    const [draggedBlock] = newBlocks.splice(draggedIndex, 1);
    newBlocks.splice(targetIndex, 0, draggedBlock);
    setBlocks(newBlocks);
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  // Handle dropping new block types from the toolbar
  const handleToolbarDragStart = (e: React.DragEvent, type: BlockType) => {
    e.dataTransfer.effectAllowed = "copy";
    e.dataTransfer.setData("blockType", type);
  };

  const handleDropZoneDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const blockType = e.dataTransfer.getData("blockType") as BlockType;
    if (blockType) {
      addBlock(blockType);
    }
    setDragOverIndex(null);
  };

  const handleDropZoneDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      title,
      excerpt,
      featured_image: featuredImage,
      content: blocks,
      published_at: new Date(publishedAt).toISOString(),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Meta Section */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-foreground mb-2">
            Title *
          </label>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter post title"
            required
            className="text-lg"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-foreground mb-2">
            Excerpt *
          </label>
          <Textarea
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="Brief description of the post (1-2 sentences)"
            rows={2}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Featured Image
          </label>
          <ImageUploader
            value={featuredImage}
            onChange={setFeaturedImage}
            label="Upload Featured Image"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            <Calendar className="w-4 h-4 inline mr-1" />
            Published Date
          </label>
          <Input
            type="date"
            value={publishedAt}
            onChange={(e) => setPublishedAt(e.target.value)}
          />
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-border pt-6">
        <h3 className="font-medium text-foreground mb-4">Content Blocks</h3>

        {/* Block Toolbar */}
        <div className="flex flex-wrap gap-2 mb-4 p-3 bg-muted/50 rounded-sm">
          <span className="text-sm text-muted-foreground mr-2 self-center">
            Drag or click to add:
          </span>
          {BLOCK_TYPES.map(({ type, label, icon }) => (
            <Button
              key={type}
              type="button"
              variant="outline"
              size="sm"
              draggable
              onDragStart={(e) => handleToolbarDragStart(e, type)}
              onClick={() => addBlock(type)}
              className="cursor-grab active:cursor-grabbing"
            >
              {icon}
              <span className="ml-1">{label}</span>
            </Button>
          ))}
        </div>

        {/* Content Blocks */}
        <div
          ref={dropZoneRef}
          className="min-h-[200px] border-2 border-dashed border-border rounded-sm p-4 space-y-3"
          onDrop={handleDropZoneDrop}
          onDragOver={handleDropZoneDragOver}
        >
          {blocks.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Plus className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>Drag blocks here or click the buttons above to add content</p>
            </div>
          ) : (
            blocks.map((block, index) => (
              <div
                key={block.id}
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, index)}
                onDragEnd={handleDragEnd}
                className={`group relative ${
                  dragOverIndex === index
                    ? "border-t-2 border-primary pt-2"
                    : ""
                } ${draggedIndex === index ? "opacity-50" : ""}`}
              >
                <Card className="p-3">
                  <div className="flex items-start gap-2">
                    <div className="cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground pt-2">
                      <GripVertical className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                          {block.type === "heading1" && "Heading 1"}
                          {block.type === "heading2" && "Heading 2"}
                          {block.type === "paragraph" && "Paragraph"}
                          {block.type === "image" && "Image"}
                        </span>
                      </div>
                      {block.type === "heading1" && (
                        <Input
                          value={block.content}
                          onChange={(e) => updateBlock(block.id, e.target.value)}
                          placeholder="Enter heading..."
                          className="text-2xl font-serif"
                        />
                      )}
                      {block.type === "heading2" && (
                        <Input
                          value={block.content}
                          onChange={(e) => updateBlock(block.id, e.target.value)}
                          placeholder="Enter subheading..."
                          className="text-xl font-serif"
                        />
                      )}
                      {block.type === "paragraph" && (
                        <Textarea
                          value={block.content}
                          onChange={(e) => updateBlock(block.id, e.target.value)}
                          placeholder="Enter paragraph text... Use **text** for bold."
                          rows={3}
                        />
                      )}
                      {block.type === "image" && (
                        <ImageUploader
                          value={block.content}
                          onChange={(url) => updateBlock(block.id, url)}
                          label="Upload Image"
                        />
                      )}
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeBlock(block.id)}
                      className="text-destructive hover:text-destructive hover:bg-destructive/10 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </Card>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <Button type="submit" disabled={isPending || !title || !excerpt}>
          {isPending ? "Saving..." : submitLabel}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}

// Helper function to convert blocks to plain text for storage
export function blocksToContent(blocks: ContentBlock[]): string {
  return blocks
    .map((block) => {
      switch (block.type) {
        case "heading1":
          return `# ${block.content}`;
        case "heading2":
          return `## ${block.content}`;
        case "paragraph":
          return block.content;
        case "image":
          return `![image](${block.content})`;
        default:
          return block.content;
      }
    })
    .join("\n\n");
}

// Helper function to parse content back into blocks
export function contentToBlocks(content: string): ContentBlock[] {
  if (!content) return [];
  
  // Check if content is already JSON (array of blocks)
  try {
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed)) {
      return parsed;
    }
  } catch {
    // Not JSON, parse as markdown
  }

  const lines = content.split("\n\n").filter((line) => line.trim());
  return lines.map((line) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("# ")) {
      return {
        id: generateId(),
        type: "heading1" as BlockType,
        content: trimmed.replace("# ", ""),
      };
    }
    if (trimmed.startsWith("## ")) {
      return {
        id: generateId(),
        type: "heading2" as BlockType,
        content: trimmed.replace("## ", ""),
      };
    }
    if (trimmed.startsWith("![image](") && trimmed.endsWith(")")) {
      return {
        id: generateId(),
        type: "image" as BlockType,
        content: trimmed.slice(9, -1),
      };
    }
    return {
      id: generateId(),
      type: "paragraph" as BlockType,
      content: trimmed,
    };
  });
}
