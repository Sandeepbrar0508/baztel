import React, { useState, useEffect, useRef } from "react";
import { influencerComponent } from "@/types/influencerComponent";
import EsimsList from "./_components/EsimsList";

const Index: influencerComponent = () => {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const esimListRef = useRef<{ handleExport: () => void }>(null)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 100);

    return () => {
      clearTimeout(handler);
    };
  }, [search]);

  const handleExportClick = () => {
    esimListRef.current?.handleExport();
  };

  return (
    <div>
      <div className="content mt-3">
        <div className="card esimMain-content">
          <div className="card-header border-0 bg-transparent mt-2 d-flex justify-content-between align-items-center gap-3 flex-wrap">
            <h3 className="card-title header-content m-0">eSIM’s</h3>
            <div className="card-header d-flex gap-2 align-items-center border-0 bg-transparent p-0">
              <input
                type="text"
                className="form-control"
                placeholder="Search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button className="btn btn-primary" onClick={handleExportClick}>
                Export
              </button>
            </div>
          </div>
          <div className="card-body table-tabbing userPayment-tabbing">
            <EsimsList ref={esimListRef} search={debouncedSearch} />
          </div>
        </div>
      </div>
    </div>
  );
};

Index.useInfluencerLayout = true;

export default Index;
