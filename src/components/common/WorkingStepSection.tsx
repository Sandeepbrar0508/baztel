import images from '../../images/images';
import Image from "next/image";
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { getWorkingStep } from '../../store/actions/workingStepActions';
import ReactHtmlParser from 'react-html-parser';
import { useEffect } from 'react';
import { RootState, AppDispatch } from '../../store/store'; // Adjust the import path to your RootState type
import { Spinner, Row, Col, Container } from 'react-bootstrap';
const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
interface WorkingStepSectionProps {
  pageType: string;
}

export default function WorkingStepSection({ pageType }: WorkingStepSectionProps) {
  const dispatch = useDispatch<AppDispatch>();
  const limit = pageType === 'home' ? 0 : 0;

  useEffect(() => {
    dispatch(getWorkingStep({ limit }));
  }, [dispatch, limit]);

  const workingSteps = useSelector((state: RootState) => state.workingStep.workingSteps);
  const loading = useSelector((state: RootState) => state.workingStep.loading);

  return (

    <section className='section-space plan-section'>
      <img className='wave3' src={images.Wave3.src} style={{ height: "auto" }} alt='wave3' />
      <Container>
        <Row>
          <Col md={8} className="offset-md-2 col-sm-12">
            <div className='main-title'>How does it work?</div>
            {/* <p className='p-text'>It is a long established fact that a reader will be distracted</p> */}
          </Col>
        </Row>
        {workingSteps.length > 0 ? (
          workingSteps.map((workingStep, index) => (
            
            <Row
              key={index}
              className={`mt-5 mb-5 custom-row ${((index + 1) % 2 === 0) ? 'row-rev' : ''}`}
            >
              <Col md={10} className="offset-md-1 col-sm-12">
                <Row className='align-items-center'>
                  {((index + 1) % 2 === 0) ? (
                    <>
                      <Col md={7} className="text-left">
                        {/* <img className={`step${index + 1}`} src={workingStep.image.src} height={100} width={100} alt={`step${index + 1}`} /> */}
                        <img className={`step${index + 1}`} src={workingStep.image_url} alt={`step${index + 1}`} />
                      </Col>
                      <Col md={5}>
                        <div className='step-div'>
                          <div className='count-title'>0{index + 1}</div>
                          <div className='step-title'>{workingStep.title}</div>
                          <p>{workingStep.description}</p>
                        </div>
                      </Col>
                    </>
                  ) : (
                    <>
                      <Col md={5}>
                        <div className='step-div'>
                          <div className='count-title'>0{index + 1}</div>
                          <div className='step-title'>{workingStep.title}</div>
                          <p>{workingStep.description}</p>
                        </div>
                      </Col>
                      <Col md={7} className="text-right">
                        {/* <img className={`step${index + 1}`} src={workingStep.image.src} height={100} width={100} alt={`step${index + 1}`} /> */}
                        <img className={`step${index + 1}`} src={workingStep.image_url} alt={`step${index + 1}`} />
                      </Col>
                    </>
                  )}
                </Row>
              </Col>
            </Row>
          ))
        ) : loading ? (
          <div className='text-center'>
            <Spinner animation="border" style={{ borderColor: '#8c82fc', borderTopColor: 'transparent' }} />
          </div>
        ) : (
          <p>No workingStep available.</p>
        )}
      </Container>
    </section>
  );
}
