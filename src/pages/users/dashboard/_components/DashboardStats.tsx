import React from "react";
import {
    CircularProgressbarWithChildren,
    buildStyles,
} from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { Box } from "@mui/material";
import Link from "next/link";

interface DashboardStatProps {
    esim: any;
}

const EsimDetailsSection: React.FC<{ esim: any }> = ({ esim }) => (
    <div className="col-sm-12 col-md-12 col-lg-6 col-xl-4 mb-xl-0 mb-3">
        <div className="esim-stats-1 esim-stats">
            <p className="stats-color-description">
                eSim <br /> Detail
            </p>
            <div className="stats-content mx-auto">
                <h2>eSIM No.</h2>
                <p>{esim?.iccid || "N/A"}</p>
                <Link href={
                            esim?.activationStatus === "ACTIVE" ||
                            esim?.activationStatus === "ACTIVATE NOW" ||
                            esim?.activationStatus === "RE-ACTIVE"
                            ? "/users/barcode"
                            : "/users/add-new-sim"
                        }>
                    <button
                        className={`btn ${
                            esim?.activationStatus === "ACTIVE"
                                ? "btn-success" // Green for ACTIVE
                                : esim?.activationStatus === "RE-ACTIVE" || esim?.activationStatus === "ACTIVATE NOW"
                                ? "btn-warning" // Yellow for RE-ACTIVE or ACTIVATE NOW
                                : "btn-danger" // Red for all other statuses
                        }`}
                    >
                        {esim?.activationStatus || "N/A"}
                    </button>
                </Link>
            </div>
        </div>
    </div>
);

const DataUsageSection: React.FC<{ esim: any }> = ({ esim }) => {
    const isFullyUsed = esim?.orderUsageValue === esim?.totalVolumeValue;

    return (
        <div className="col-sm-12 col-md-12 col-lg-6 col-xl-4 mb-xl-0 mb-3">
            <div className="esim-stats-2 esim-stats">
                <p className="stats-color-description">Data <br /> Usage</p>
                <div className="stats-content">
                    <div className="bothpieChart">
                        <CircularProgressbarWithChildren
                            value={esim?.orderUsageValue || 0}
                            minValue={0}
                            maxValue={esim?.totalVolumeValue || 1}
                            styles={buildStyles({
                                rotation: 0.5,
                                strokeLinecap: "round",
                                textSize: "14px",
                                trailColor: isFullyUsed ? "#A9A9A9" : "#2196F3",
                                pathColor: isFullyUsed ? "#D3D3D3" : "#f0f0f0",
                            })}
                        >
                            <div style={{ textAlign: "center", fontSize: "14px", width:'82%' }}>
                                <strong>{esim?.orderUsage || 0}</strong>
                                <br />
                                of {esim?.totalVolume || 0} USED
                            </div>
                        </CircularProgressbarWithChildren>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ValiditySection: React.FC<{ esim: any }> = ({ esim }) => {
    const {
        totalDuration = 0,
        pendingDays = 0,
        remainingHours = 0,
        remainingMinutes = 0,
        isExpired = false,
    } = esim?.pendingValidity || {};

    const value =
        pendingDays > 0
            ? pendingDays
            : remainingHours > 0
                ? remainingHours
                : remainingMinutes;
    const maxValue =
        pendingDays > 0 ? totalDuration : remainingHours > 0 ? 24 : 60;

    let displayValue: JSX.Element | string | null = null;

    if (pendingDays > 0) {
        displayValue = (
            <>
                <strong>{pendingDays} day{pendingDays > 1 ? "s" : ""}</strong>
                <br />
                <span>of {totalDuration} days remaining</span>
            </>
        );
    } else if (remainingHours > 0) {
        displayValue = (
            <>
                <strong>{remainingHours} hour{remainingHours > 1 ? "s" : ""}</strong>
                <br />
                <span>of {totalDuration} days remaining</span>
            </>
        );
    } else if (remainingMinutes > 0) {
        displayValue = (
            <>
                <strong>{remainingMinutes} minute{remainingMinutes > 1 ? "s" : ""}</strong>
                <br />
                <span>of {totalDuration} days remaining</span>
            </>
        );
    } else if (!isExpired) {
        displayValue = (
            <>
                <strong>Expiry Soon</strong>
                <br />
                <span>of {totalDuration} days total validity</span>
            </>
        );
    } else {
        displayValue = (
            <>
                <strong>Expired</strong>
                <br />
                <span>of {totalDuration} days total validity</span>
            </>
        );
    }

    return (
        <div className="col-sm-12 col-md-12 col-lg-6 col-xl-4 mb-xl-0 mb-3"> 
            <div className="esim-stats-4 esim-stats">
                <p className="stats-color-description">Validity</p>
                <div className="stats-content w-100">
                    <div className="bothpieChart">
                        {esim?.activateTime === null ? (
                            <Link href={
                                esim?.activationStatus === "ACTIVATE NOW" ||
                                esim?.activationStatus === "RE-ACTIVE"
                                ? "/users/barcode"
                                : "/users/add-new-sim"
                            }>
                                <button className="btn btn-primary">
                                    {esim?.activationStatus || "N/A"}
                                </button>
                            </Link>
                        ) : (
                            <CircularProgressbarWithChildren
                                value={value}
                                maxValue={maxValue}
                                circleRatio={0.5}
                                styles={{
                                    root: { transform: "rotate(0.75turn)" },
                                    path: { stroke: "green", strokeLinecap: "butt" },
                                    trail: { stroke: "#C4C4C4", strokeLinecap: "butt" },
                                }}
                            >
                                <div style={{ textAlign: "center", fontSize: "14px" }}>
                                    {displayValue}
                                </div>
                            </CircularProgressbarWithChildren>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

const DashboardStats: React.FC<DashboardStatProps> = ({ esim }) => (
    <div className="row">
        <EsimDetailsSection esim={esim} />
        <DataUsageSection esim={esim} />
        <ValiditySection esim={esim} />
    </div>
);

export default DashboardStats;
