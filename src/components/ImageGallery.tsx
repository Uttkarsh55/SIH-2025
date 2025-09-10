import { useState, useRef } from 'react';
import { Upload, ChevronLeft, ChevronRight, Play, Pause, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ImageGalleryProps {
  translations: any;
}

export const ImageGallery = ({ translations }: ImageGalleryProps) => {
  const [images, setImages] = useState([
    { id: 1, url: '/placeholder.svg', name: 'Crop Field 1', date: '2024-01-08' },
    { id: 2, url: '/placeholder.svg', name: 'Irrigation System', date: '2024-01-07' },
    { id: 3, url: '/placeholder.svg', name: 'Sensor Installation', date: '2024-01-06' },
    { id: 4, url: '/placeholder.svg', name: 'Harvest Season', date: '2024-01-05' }
  ]);
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      Array.from(files).forEach((file) => {
        if (file.type.startsWith('image/')) {
          const reader = new FileReader();
          reader.onload = (e) => {
            const newImage = {
              id: Date.now() + Math.random(),
              url: e.target?.result as string,
              name: file.name,
              date: new Date().toISOString().split('T')[0]
            };
            setImages(prev => [newImage, ...prev]);
          };
          reader.readAsDataURL(file);
        }
      });
    }
    // Clear input
    if (event.target) {
      event.target.value = '';
    }
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const removeImage = (id: number) => {
    setImages(prev => prev.filter(img => img.id !== id));
    if (currentIndex >= images.length - 1) {
      setCurrentIndex(Math.max(0, images.length - 2));
    }
  };

  // Auto-play functionality
  useState(() => {
    let interval: NodeJS.Timeout;
    if (isAutoplay && images.length > 1) {
      interval = setInterval(nextImage, 3000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  });

  if (images.length === 0) {
    return (
      <div className="dashboard-card text-center">
        <h2 className="text-lg font-bold mb-4">
          {translations.imageGallery || 'Image Gallery'}
        </h2>
        <div className="py-12 border-2 border-dashed border-border/50 rounded-lg">
          <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground mb-4">
            {translations.noImages || 'No images uploaded yet'}
          </p>
          <Button onClick={() => fileInputRef.current?.click()}>
            <Upload className="w-4 h-4 mr-2" />
            {translations.uploadFirst || 'Upload First Image'}
          </Button>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileUpload}
          className="hidden"
        />
      </div>
    );
  }

  return (
    <div className="dashboard-card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-foreground">
          {translations.imageGallery || 'Image Gallery'}
        </h2>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsAutoplay(!isAutoplay)}
            className={isAutoplay ? 'text-primary' : 'text-muted-foreground'}
          >
            {isAutoplay ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </Button>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Main Image Display */}
      <div className="relative mb-4 bg-muted rounded-lg overflow-hidden aspect-video">
        <img
          src={images[currentIndex]?.url}
          alt={images[currentIndex]?.name}
          className="w-full h-full object-cover"
        />
        
        {/* Navigation Buttons */}
        {images.length > 1 && (
          <>
            <Button
              variant="ghost"
              size="sm"
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/20 hover:bg-black/40 text-white backdrop-blur-sm"
              onClick={prevImage}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/20 hover:bg-black/40 text-white backdrop-blur-sm"
              onClick={nextImage}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </>
        )}

        {/* Remove Button */}
        <Button
          variant="ghost"
          size="sm"
          className="absolute top-2 right-2 bg-destructive/20 hover:bg-destructive/40 text-white backdrop-blur-sm"
          onClick={() => removeImage(images[currentIndex].id)}
        >
          <X className="w-4 h-4" />
        </Button>

        {/* Image Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white p-3 backdrop-blur-sm">
          <div className="font-medium">{images[currentIndex]?.name}</div>
          <div className="text-sm opacity-75">{images[currentIndex]?.date}</div>
        </div>
      </div>

      {/* Thumbnail Navigation */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {images.map((image, index) => (
          <img
            key={image.id}
            src={image.url}
            alt={image.name}
            className={`gallery-thumbnail flex-shrink-0 ${
              index === currentIndex ? 'gallery-thumbnail-active' : ''
            }`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>

      {/* Image Counter */}
      <div className="flex justify-between items-center mt-3 text-sm text-muted-foreground">
        <span>
          {currentIndex + 1} / {images.length} {translations.images || 'images'}
        </span>
        {isAutoplay && (
          <span className="flex items-center gap-1">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            {translations.autoplay || 'Autoplay'}
          </span>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/jpeg,image/jpg,image/png"
        onChange={handleFileUpload}
        className="hidden"
      />
    </div>
  );
};