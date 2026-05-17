import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Thumbs } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/thumbs";
import { resolveImageUrl } from "./utils/assets";

export default function ImageSwiper({ images = [] }) {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  if (!images.length) return null;

  return (
    <div className="space-y-4">
      <Swiper
        modules={[Navigation, Pagination, Thumbs]}
        navigation
        pagination={{ clickable: true }}
        thumbs={{ swiper: thumbsSwiper }}
        className="rounded-2xl overflow-hidden"
      >
        {images.map((img, idx) => (
          <SwiperSlide key={`${img}-${idx}`}>
            <img
              src={resolveImageUrl(img)}
              alt={`Product ${idx + 1}`}
              className="w-full h-96 md:h-[500px] object-cover"
              onError={(event) => {
                event.currentTarget.src = "/placeholder.svg";
              }}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {images.length > 1 && (
        <Swiper
          onSwiper={setThumbsSwiper}
          modules={[Thumbs]}
          spaceBetween={10}
          slidesPerView={4}
          className="cursor-pointer"
        >
          {images.map((img, idx) => (
            <SwiperSlide key={`thumb-${img}-${idx}`}>
              <img
                src={resolveImageUrl(img)}
                alt={`Thumb ${idx + 1}`}
                className="w-full h-20 object-cover rounded-lg border-2 border-transparent hover:border-primary transition"
                onError={(event) => {
                  event.currentTarget.src = "/placeholder.svg";
                }}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </div>
  );
}

