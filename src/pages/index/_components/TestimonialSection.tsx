import images from '../../../images/images';
import Image from "next/image";
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { getTestimonials } from '@/store/actions/testimonialsActions';
import ReactHtmlParser from 'react-html-parser';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Autoplay, Pagination } from 'swiper/modules';
import { useEffect } from 'react';
import { RootState, AppDispatch } from '../../../store/store';
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const TestimonialSection: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(getTestimonials({ limit: 10 }));
  }, [dispatch]);

  const testimonial = useSelector((state: RootState) => state.testimonial.testimonials);

  return (
    <section className='section-space why-baztel testimonial-div'>
      <img className='twave1' src={images.Twave1.src} style={{ height: "auto" }} alt='twave1' />
      <img className='twave2' src={images.Twave2.src} style={{ height: "auto" }} alt='twave2' />
      <Container>
        <Row>
          <Col md={8} className="offset-md-2 col-sm-12">
            <div className='main-title'>Testimonials</div>
            {/* <p className='p-text'>It is a long established fact that a reader will be distracted</p> */}
          </Col>
        </Row>
        <Row>
          <Col md={8} className="offset-md-2 col-sm-12">
            <div className='testimonial-slider'>
              <Swiper
                pagination={true}
                modules={[Pagination, Autoplay]}
                className="mySwiper swiper-custom"
                autoplay={{
                  delay: 2000,
                  disableOnInteraction: false,
                }}
              >
                {testimonial.length > 0 ? (
                  testimonial.map((testimonialItem, index) => (
                    <SwiperSlide key={index}>
                      <div className='testimonial-div1'>
                        <img className='comma-img' src={images.Commas.src} style={{ height: "auto" }} alt='commas' />
                        <img className='avtar-img' src={testimonialItem.image} alt='avatar' />
                        <p className='p-text'>{ReactHtmlParser(testimonialItem.comment)}</p>
                        <p className='client-name'>{testimonialItem.name}</p>
                      </div>
                    </SwiperSlide>
                  ))
                ) : (
                  <p>Loading Testimonial...</p>
                )}
              </Swiper>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default TestimonialSection;
