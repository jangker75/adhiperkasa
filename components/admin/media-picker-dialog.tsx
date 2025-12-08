"use client";

import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, Image as ImageIcon, Check, X } from "lucide-react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { mediaService } from "@/lib/api";
import type { Media } from "@/types/api";

interface MediaPickerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelect: (url: string) => void;
  currentImage?: string;
}

export function MediaPickerDialog({
  open,
  onOpenChange,
  onSelect,
  currentImage,
}: MediaPickerDialogProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedImage, setSelectedImage] = useState<string | null>(currentImage || null);

  // Sync selectedImage when currentImage changes or dialog opens
  useEffect(() => {
    if (open) {
      setSelectedImage(currentImage || null);
    }
  }, [open, currentImage]);

  const { data: mediaList, isLoading } = useQuery({
    queryKey: ["media"],
    queryFn: mediaService.getAll,
    enabled: open,
  });

  const filteredMedia = mediaList?.filter((media: Media) =>
    media.filename.toLowerCase().includes(searchQuery.toLowerCase()) &&
    media.mime_type.startsWith("image/")
  );

  const handleConfirm = () => {
    if (selectedImage) {
      onSelect(selectedImage);
      onOpenChange(false);
    }
  };

  const handleClear = () => {
    setSelectedImage(null);
    onSelect("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle>Select Image from Media Library</DialogTitle>
        </DialogHeader>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search images..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8"
          />
        </div>

        {/* Media Grid */}
        <ScrollArea className="h-[400px] rounded-md border p-4">
          {isLoading ? (
            <div className="grid grid-cols-4 md:grid-cols-5 gap-4">
              {Array.from({ length: 10 }).map((_, i) => (
                <Skeleton key={i} className="aspect-square rounded-lg" />
              ))}
            </div>
          ) : filteredMedia && filteredMedia.length > 0 ? (
            <div className="grid grid-cols-4 md:grid-cols-5 gap-4">
              {filteredMedia.map((media: Media) => (
                <div
                  key={media.id}
                  onClick={() => setSelectedImage(media.url)}
                  className={cn(
                    "relative aspect-square rounded-lg overflow-hidden cursor-pointer border-2 transition-all hover:border-primary/50",
                    selectedImage === media.url
                      ? "border-primary ring-2 ring-primary ring-offset-2"
                      : "border-transparent"
                  )}
                >
                  <Image
                    src={media.url}
                    alt={media.filename}
                    fill
                    className="object-cover"
                  />
                  {selectedImage === media.url && (
                    <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                      <div className="bg-primary rounded-full p-1">
                        <Check className="h-4 w-4 text-primary-foreground" />
                      </div>
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-1">
                    <p className="text-xs text-white truncate">
                      {media.filename}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center py-10">
              <ImageIcon className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">
                {searchQuery ? "No images found matching your search" : "No images in media library"}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Upload images in the Media Library first
              </p>
            </div>
          )}
        </ScrollArea>

        {/* Preview Selected */}
        {selectedImage && (
          <div className="flex items-center gap-4 p-3 bg-muted rounded-lg">
            <div className="relative h-16 w-16 rounded-md overflow-hidden flex-shrink-0">
              <Image
                src={selectedImage}
                alt="Selected"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium">Selected Image</p>
              <p className="text-xs text-muted-foreground truncate">
                {selectedImage}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSelectedImage(null)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        )}

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          {currentImage && (
            <Button variant="destructive" onClick={handleClear}>
              Clear Image
            </Button>
          )}
          <Button onClick={handleConfirm} disabled={!selectedImage}>
            Select Image
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
