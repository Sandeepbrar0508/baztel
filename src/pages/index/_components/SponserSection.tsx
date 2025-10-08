import images from '../../../images/images';
import Image from "next/image";
import Link from 'next/link';
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const SponserSection: React.FC = () => {
  return (
    <>
    <section className='sponser-section'>
        <ul className='sponser-ul'>
          <li>
            <img src={images.S1.src} alt='s1' />
            <div id="full-stars-example">
              <div className="rating-group">
                  <input className="rating__input rating__input--none" name="rating" id="rating-none" value="0" type="radio" />
                  <span className='rating-count'>4.8</span>
                  <label aria-label="1 star" className="rating__label"><i className="rating__icon rating__icon--star fa fa-star"></i></label>
                  <input className="rating__input" name="rating" id="rating-1" value="1" type="radio" />
                  <label aria-label="2 stars" className="rating__label"><i className="rating__icon rating__icon--star fa fa-star"></i></label>
                  <input className="rating__input" name="rating" id="rating-2" value="2" type="radio" />
                  <label aria-label="3 stars" className="rating__label"><i className="rating__icon rating__icon--star fa fa-star"></i></label>
                  <input className="rating__input" name="rating" id="rating-3" value="3" type="radio" checked />
                  <label aria-label="4 stars" className="rating__label"><i className="rating__icon rating__icon--star fa fa-star"></i></label>
                  <input className="rating__input" name="rating" id="rating-4" value="4" type="radio" />
                  <label aria-label="5 stars" className="rating__label"><i className="rating__icon rating__icon--star fa fa-star"></i></label>
                  <input className="rating__input" name="rating" id="rating-5" value="5" type="radio" />
              </div>
              </div>
          </li>
          <li>
            <img src={images.S2.src} alt='s2' />
            <div id="full-stars-example">
              <div className="rating-group">
                  <input className="rating__input rating__input--none" name="rating" id="rating-none" value="0" type="radio" />
                  <span className='rating-count'>4.8</span>
                  <label aria-label="1 star" className="rating__label"><i className="rating__icon rating__icon--star fa fa-star"></i></label>
                  <input className="rating__input" name="rating" id="rating-1" value="1" type="radio" />
                  <label aria-label="2 stars" className="rating__label"><i className="rating__icon rating__icon--star fa fa-star"></i></label>
                  <input className="rating__input" name="rating" id="rating-2" value="2" type="radio" />
                  <label aria-label="3 stars" className="rating__label"><i className="rating__icon rating__icon--star fa fa-star"></i></label>
                  <input className="rating__input" name="rating" id="rating-3" value="3" type="radio" checked />
                  <label aria-label="4 stars" className="rating__label"><i className="rating__icon rating__icon--star fa fa-star"></i></label>
                  <input className="rating__input" name="rating" id="rating-4" value="4" type="radio" />
                  <label aria-label="5 stars" className="rating__label"><i className="rating__icon rating__icon--star fa fa-star"></i></label>
                  <input className="rating__input" name="rating" id="rating-5" value="5" type="radio" />
              </div>
              </div>
          </li>
          <li>
            <img src={images.S3.src} alt='s3' />
            <div id="full-stars-example">
              <div className="rating-group">
                  <input className="rating__input rating__input--none" name="rating" id="rating-none" value="0" type="radio" />
                  <span className='rating-count'>4.8</span>
                  <label aria-label="1 star" className="rating__label"><i className="rating__icon rating__icon--star fa fa-star"></i></label>
                  <input className="rating__input" name="rating" id="rating-1" value="1" type="radio" />
                  <label aria-label="2 stars" className="rating__label"><i className="rating__icon rating__icon--star fa fa-star"></i></label>
                  <input className="rating__input" name="rating" id="rating-2" value="2" type="radio" />
                  <label aria-label="3 stars" className="rating__label"><i className="rating__icon rating__icon--star fa fa-star"></i></label>
                  <input className="rating__input" name="rating" id="rating-3" value="3" type="radio" checked />
                  <label aria-label="4 stars" className="rating__label"><i className="rating__icon rating__icon--star fa fa-star"></i></label>
                  <input className="rating__input" name="rating" id="rating-4" value="4" type="radio" />
                  <label aria-label="5 stars" className="rating__label"><i className="rating__icon rating__icon--star fa fa-star"></i></label>
                  <input className="rating__input" name="rating" id="rating-5" value="5" type="radio" />
              </div>
              </div>
          </li>
        </ul>
    </section>
    </>
  );
}

export default SponserSection;
