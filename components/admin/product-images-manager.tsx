"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Upload,
  Image as ImageIcon,
  Trash2,
  Star,
  StarOff,
  GripVertical,
  Loader2,
  Plus,
} from "lucide-react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { mediaService } from "@/lib/api";
import { cn } from "@/lib/utils";
import { MediaPickerDialog } from "./media-picker-dialog";

interface ProductImage {
  id?: string;
  url: string;
  alt?: string;
  is_primary?: boolean;
  order?: number;
}

interface ProductImagesManagerProps {
  productId: string;
  images: ProductImage[];
  onImagesChange: (images: ProductImage[]) => void;
  maxImages?: number;
}

export function ProductImagesManager({
  productId,
  images,
  onImagesChange,
  maxImages = 8,
}: ProductImagesManagerProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [isMediaPickerOpen, setIsMediaPickerOpen] = useState(false);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (images.length + acceptedFiles.length > maxImages) {
        toast({
          variant: "destructive",
          title: "Too many images",
          description: `Maximum ${maxImages} images allowed. You can add ${maxImages - images.length} more.`,
        });
        return;
      }

      setIsUploading(true);
      try {
        const uploadedImages: ProductImage[] = [];

        for (const file of acceptedFiles) {
          const media = await mediaService.upload(file);
          uploadedImages.push({
            url: media.url,
            alt: file.name.replace(/\.[^/.]+$/, ""),
            is_primary: images.length === 0 && uploadedImages.length === 0,
          });
        }

        onImagesChange([...images, ...uploadedImages]);
        queryClient.invalidateQueries({ queryKey: ["media"] });

        toast({
          title: "Upload successful",
          description: `${acceptedFiles.length} image(s) uploaded.`,
        });
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Upload failed",
          description: "Failed to upload images.",
        });
      } finally {
        setIsUploading(false);
      }
    },
    [images, maxImages, onImagesChange, queryClient, toast]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".png", ".jpg", ".jpeg", ".gif", ".webp"],
    },
    disabled: images.length >= maxImages,
  });

  const handleSelectFromMedia = (url: string) => {
    if (images.length >= maxImages) {
      toast({
        variant: "destructive",
        title: "Maximum images reached",
        description: `You can only have ${maxImages} images per product.`,
      });
      return;
    }

    const newImage: ProductImage = {
      url,
      alt: "",
      is_primary: images.length === 0,
    };

    onImagesChange([...images, newImage]);
    setIsMediaPickerOpen(false);
  };

  const handleRemoveImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    
    // If removed image was primary, set first remaining as primary
    if (images[index].is_primary && newImages.length > 0) {
      newImages[0].is_primary = true;
    }
    
    onImagesChange(newImages);
  };

  const handleSetPrimary = (index: number) => {
    const newImages = images.map((img, i) => ({
      ...img,
      is_primary: i === index,
    }));
    onImagesChange(newImages);
  };

  // Drag and drop reordering
  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;

    const newImages = [...images];
    const draggedImage = newImages[draggedIndex];
    newImages.splice(draggedIndex, 1);
    newImages.splice(index, 0, draggedImage);
    
    setDraggedIndex(index);
    onImagesChange(newImages);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Product Images</span>
          <span className="text-sm font-normal text-muted-foreground">
            {images.length}/{maxImages}
          </span>
        </CardTitle>
        <CardDescription>
          Upload or select images for this product. Drag to reorder. First image or starred image will be the primary.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Image Grid */}
        {images.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {images.map((image, index) => (
              <div
                key={image.id || index}
                draggable
                onDragStart={() => handleDragStart(index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDragEnd={handleDragEnd}
                className={cn(
                  "relative aspect-square rounded-lg overflow-hidden border-2 bg-muted group cursor-move",
                  image.is_primary ? "border-primary" : "border-transparent",
                  draggedIndex === index && "opacity-50"
                )}
              >
                <Image
                  src={image.url}
                  alt={image.alt || `Product image ${index + 1}`}
                  fill
                  className="object-cover"
                />
                
                {/* Primary Badge */}
                {image.is_primary && (
                  <div className="absolute top-2 left-2 bg-primary text-primary-foreground text-xs px-2 py-0.5 rounded">
                    Primary
                  </div>
                )}

                {/* Drag Handle */}
                <div className="absolute top-2 right-2 p-1 bg-black/50 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                  <GripVertical className="h-4 w-4 text-white" />
                </div>

                {/* Actions Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <Button
                    type="button"
                    variant="secondary"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => handleSetPrimary(index)}
                    title={image.is_primary ? "Primary image" : "Set as primary"}
                  >
                    {image.is_primary ? (
                      <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                    ) : (
                      <StarOff className="h-4 w-4" />
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => handleRemoveImage(index)}
                    title="Remove image"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Upload Area */}
        {images.length < maxImages && (
          <div className="flex gap-4">
            <div
              {...getRootProps()}
              className={cn(
                "flex-1 border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors",
                isDragActive
                  ? "border-primary bg-primary/5"
                  : "border-muted-foreground/25 hover:border-primary/50",
                images.length >= maxImages && "opacity-50 cursor-not-allowed"
              )}
            >
              <input {...getInputProps()} />
              {isUploading ? (
                <div className="flex flex-col items-center gap-2">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">Uploading...</p>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <Upload className="h-8 w-8 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    {isDragActive
                      ? "Drop images here..."
                      : "Drag & drop images, or click to upload"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    PNG, JPG, GIF, WebP
                  </p>
                </div>
              )}
            </div>

            <Button
              type="button"
              variant="outline"
              className="h-auto flex-col gap-2 px-6"
              onClick={() => setIsMediaPickerOpen(true)}
            >
              <ImageIcon className="h-8 w-8" />
              <span className="text-sm">From Library</span>
            </Button>
          </div>
        )}

        {images.length >= maxImages && (
          <p className="text-sm text-muted-foreground text-center">
            Maximum {maxImages} images reached. Remove an image to add more.
          </p>
        )}

        {/* Media Picker Dialog */}
        <MediaPickerDialog
          open={isMediaPickerOpen}
          onOpenChange={setIsMediaPickerOpen}
          onSelect={handleSelectFromMedia}
        />
      </CardContent>
    </Card>
  );
}
