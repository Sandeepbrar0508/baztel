import { useDispatch, useSelector } from "react-redux";
import { getFaqs } from "../../store/actions/faqActions";
import { useEffect, useMemo, useState } from "react";
import { RootState, AppDispatch } from "../../store/store";
import { Spinner, Row, Col } from "react-bootstrap";
import Accordion from "react-bootstrap/Accordion";
import DOMPurify from "dompurify";
import { setFaq } from "@/store/slices/faqSlice";
import Pagination from "react-bootstrap/Pagination";
interface FaqSectionProps {
  pageType: string;
  id?: any;
  search? :any;
}


export default function FaqSection({ pageType ,id , search}: FaqSectionProps) {
  const dispatch = useDispatch<AppDispatch>();
  const limit = 10;
  const type = pageType === "home" ? "home" : "faq";
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const [currentPage, setCurrentPage] = useState(1);
  const pagination = useSelector((state: RootState) => state.faq.pagination); // totalPages, currentPage etc.

  useEffect(() => {
    dispatch(getFaqs({ limit, type,id, search:debouncedSearch,page: currentPage  }));
  }, [dispatch, limit, currentPage]);

  const faqs = useSelector((state: RootState) => state.faq.faqs);
  const loading = useSelector((state: RootState) => state.faq.loading);


  console.log("faqs111", search, debouncedSearch);
  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search);
      setCurrentPage(1)
    }, 300); // Wait 300ms after user stops typing

    return () => clearTimeout(timeout);
  }, [search]);
  
    useEffect(() => {
      dispatch(getFaqs({ limit, type,id, search: debouncedSearch,page: currentPage  }));
    },[
debouncedSearch , currentPage
    ])


  function modifyLinksToOpenInNewTab(html: string) {
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = html;

    const links = tempDiv.querySelectorAll("a");
    links.forEach((link) => {
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    });

    return tempDiv.innerHTML;
  }

   const renderPagination = () => {
    if (!pagination || pagination?.total <= pagination?.per_page) return null;
    const pages = [];
    for (let i = 1; i <= pagination.last_page; i++) {
      pages.push(
        <Pagination.Item
          key={i}
          active={i === currentPage}
          onClick={() => setCurrentPage(i)}
        >
          {i}
        </Pagination.Item>
      );
    }
    return <Pagination className="justify-content-center mt-3">{pages}</Pagination>;
  };
  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search);
      setCurrentPage(1)
    }, 300); // Wait 300ms after user stops typing
    return () => clearTimeout(timeout);
  }, [search]);
  
    useEffect(() => {
      dispatch(getFaqs({ limit, type, search: debouncedSearch,page: currentPage  }));
    },[
        debouncedSearch , currentPage
    ])
  return (
    <div className="container">
      <Row>
        <Col md={8} className="offset-md-2">
          <div className="main-title text-center">
            {pageType === "home" ? "Frequently Asked Questions" : "FAQ"}
          </div>
          {/* <p className="p-text">
            It is a long established fact that a reader will be distracted
          </p> */}
        </Col>
      </Row>
      <Row className={pageType === "home" ? "mt-4" : "mt-2"}>
        <Col md={12}>
          <div className="accordian-custom">
            <Accordion defaultActiveKey="0">
              {faqs.length > 0 ? (
                faqs.map((faq, index) => (
                  <Accordion.Item
                    eventKey={index.toString()}
                    key={faq.id || index}
                  >
                    <Accordion.Header>{faq.question}</Accordion.Header>
                    <Accordion.Body>
                      <div
                        dangerouslySetInnerHTML={{
                          __html: modifyLinksToOpenInNewTab(
                            DOMPurify.sanitize(faq.answer)
                          ),
                        }}
                      />
                    </Accordion.Body>
                  </Accordion.Item>
                ))
               
              ) : loading ? (
                <div className="text-center">
                  <Spinner
                    animation="border"
                    style={{
                      borderColor: "#8c82fc",
                      borderTopColor: "transparent",
                    }}
                  />
                </div>
              ) : (
                <p>No faq available.</p>
              )}
            </Accordion>
            {pagination && renderPagination()}
          </div>
          {pageType === "home" && (
            <div className="view-country-btn-div">
              <a
                className="login-btn view-btn view-all read-more-btn"
                href="/faq"
              >
                Read More
              </a>
            </div>
          )}
        </Col>
      </Row>
    </div>
  );
}
