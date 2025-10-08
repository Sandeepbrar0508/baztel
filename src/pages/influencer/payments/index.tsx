import React, { useState, useEffect, useRef } from "react";
import { influencerComponent } from "@/types/influencerComponent";
import PaymentList from "./_components/PaymentList";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

const Index: influencerComponent = () => {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [startDate, setStartDate] = useState<dayjs.Dayjs | null>(null);
  const [endDate, setEndDate] = useState<dayjs.Dayjs | null>(null);
  const paymentListRef = useRef<{ handleExport: () => void }>(null)
  const today = dayjs();

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 100);

    return () => {
      clearTimeout(handler);
    };
  }, [search]);

  // const handleStartDateChange = (date: dayjs.Dayjs | null) => {
  //   if (date && date.isBefore(today, "day")) {
  //     setStartDate(date);
  //   } else {
  //     setStartDate(today); // Reset to today if the selected date is greater than today
  //   }
  // };

  // const handleEndDateChange = (date: dayjs.Dayjs | null) => {
  //   setEndDate(date);
  // };

  const handleStartDateChange = (date: dayjs.Dayjs | null) => {
    if (date && date.isAfter(today, "day")) {
      setStartDate(today);
    } else {
      setStartDate(date); 
      if (endDate && date && date.isAfter(endDate, "day")) {
        setEndDate(date); 
      }
    }
  };
  
  const handleEndDateChange = (date: dayjs.Dayjs | null) => {
    if (date && startDate && date.isBefore(startDate, "day")) {
      setEndDate(startDate); 
    } else {
      setEndDate(date);
    }
  };
  
  const handleExportClick = () => {
    paymentListRef.current?.handleExport();
  };

  return (
    <div>
      <div className="content mt-3">
        <div className="card esimMain-content">
          <div className="card-header border-0 bg-transparent mt-2 d-flex justify-content-between align-items-center gap-3 flex-wrap">
            <h3 className="card-title header-content  m-0">Payment</h3>
            <div className="card-header border-0 p-0 bg-transparent d-flex align-items-center flex-wrap flex-md-nowrap gap-2">
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <div className="d-flex align-items-center gap-2">
                  <DatePicker
                    label="Start Date"
                    value={startDate}
                    onChange={handleStartDateChange}
                    maxDate={today}
                  />
                  <DatePicker
                    label="End Date"
                    value={endDate}
                    onChange={handleEndDateChange}
                  />
                </div>
              </LocalizationProvider>
              <input
                type="text"
                className="form-control"
                placeholder="Search ..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button className="btn btn-primary" onClick={handleExportClick}>
                Export
              </button>
            </div>
          </div>
          <div className="card-body table-tabbing userPayment-tabbing">
            <PaymentList
              ref={paymentListRef}
              search={debouncedSearch}
              startDate={startDate ? startDate.format("YYYY-MM-DD") : ""}
              endDate={endDate ? endDate.format("YYYY-MM-DD") : ""}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

Index.useInfluencerLayout = true;

export default Index;
