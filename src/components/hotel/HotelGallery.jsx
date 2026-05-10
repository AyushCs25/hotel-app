import { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function HotelGallery({ images, hotelName }) {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <>
      <div className="grid grid-cols-4 gap-4 h-96">
        <div className="col-span-2 row-span-2 rounded-2xl overflow-hidden cursor-pointer">
          <img
            src={images[0]}
            alt={`${hotelName} main`}
            className="w-full h-full object-cover hover:opacity-95 transition-opacity"
            onClick={() => setSelectedImage(0)}
          />
        </div>
        <div className="col-span-2 grid grid-cols-2 gap-4">
          {images.slice(1, 5).map((img, index) => (
            <div key={index} className="rounded-xl overflow-hidden cursor-pointer">
              <img
                src={img}
                alt={`${hotelName} ${index + 2}`}
                className="w-full h-full object-cover hover:opacity-95 transition-opacity"
                onClick={() => setSelectedImage(index + 1)}
              />
            </div>
          ))}
        </div>
      </div>

      {selectedImage !== null && (
        <div className="modal-backdrop" onClick={() => setSelectedImage(null)}>
          <div className="relative max-w-6xl max-h-[90vh] mx-4" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-teal-400"
            >
              <X size={32} />
            </button>

            <button
              onClick={() => setSelectedImage((selectedImage - 1 + images.length) % images.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 rounded-full p-2 text-white"
            >
              <ChevronLeft size={32} />
            </button>

            <img
              src={images[selectedImage]}
              alt={`${hotelName} gallery`}
              className="max-h-[80vh] rounded-lg"
            />

            <button
              onClick={() => setSelectedImage((selectedImage + 1) % images.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 rounded-full p-2 text-white"
            >
              <ChevronRight size={32} />
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-2 h-2 rounded-full ${index === selectedImage ? 'bg-white' : 'bg-white/50'}`}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}