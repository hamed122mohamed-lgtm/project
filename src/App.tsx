import { Swiper, SwiperSlide } from "swiper/react";

// استيراد CSS
import "swiper/css";
import "swiper/css/navigation";

// استيراد الـ Navigation module بالطريقة الصح
import { Navigation } from "swiper/modules";

function App() {
  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "40px" }}>
      <div style={{ width: "800px" }}>
        <Swiper
          modules={[Navigation]}
          spaceBetween={20}
          slidesPerView={3}
          navigation
          loop={true}
        >
          <SwiperSlide>
            <img src="https://picsum.photos/id/1015/600/400" alt="صورة 1" />
          </SwiperSlide>
          <SwiperSlide>
            <img src="https://picsum.photos/id/1016/600/400" alt="صورة 2" />
          </SwiperSlide>
          <SwiperSlide>
            <img src="https://picsum.photos/id/1018/600/400" alt="صورة 3" />
          </SwiperSlide>
          <SwiperSlide>
            <img src="https://picsum.photos/id/1019/600/400" alt="صورة 4" />
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
}

export default App;
