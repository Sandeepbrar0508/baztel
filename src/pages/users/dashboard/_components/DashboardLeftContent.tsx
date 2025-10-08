import React from 'react';
import Carousel from 'react-bootstrap/Carousel';

interface PackageDetail {
  packageName?: string;
  packageCode?: string;
  duration?: number;
  volume?: string;
  country?: {
    name?: string;
  };
  markup_retail_price?: number;
  plan_currency?: string;
  plan_price?: number;
  location_network_list: {
    locationName?: string;
    operatorList: {
      operatorName?: string;
      networkType?: string;
    }[];
  }[];
}

interface DashboardLeftProps {
  packageList: PackageDetail[];
}

const DashboardLeftContent: React.FC<DashboardLeftProps> = ({ packageList }) => {

  // Check if the package list is empty
  if (!Array.isArray(packageList) || packageList.length === 0) {
    return (
      <div className="common-card-dashboard">
        <p>No active Pack Found</p>
      </div>
    );
  }

  return (
    <div className="common-card-dashboard scrollbar">
      <Carousel controls={packageList.length > 1} indicators={packageList.length > 1}>
        {packageList.map((pack, index) => (
          <Carousel.Item key={index}>
            <div>
              <h4>{pack.packageName || 'Package Name Not Available'}</h4>
              <h3>
                {pack.plan_currency || 'Currency Not Available'} ${pack.plan_price ?? 'N/A'}
              </h3>
              {/* <ul>
                <li>
                  <label>Data</label>
                  <p>{pack.volume || 'N/A'}</p>
                </li>
                <li>
                  <label>Validity</label>
                  <p>
                    {pack.duration !== undefined ? `${pack.duration} Day${pack.duration !== 1 ? 's' : ''}` : 'N/A'}
                  </p>
                </li>
                <li>
                  <label>Coverage</label>
                  <p>{pack.country?.name || 'N/A'}</p>
                </li>
                <li>
                  <label>Plan Type</label>
                  <p>Data Only</p>
                </li>
                <li>
                  <label>Network</label>
                  {Array.isArray(pack.location_network_list) && pack.location_network_list.length > 0 ? (
                    pack.location_network_list.map((location, locIndex) => (
                      <div key={locIndex}>
                        <p>{location.locationName || 'Unknown Location'}</p>
                        <p>
                          {Array.isArray(location.operatorList) && location.operatorList.length > 0 ? (
                            location.operatorList.map((operator, opIndex) => (
                              <span key={opIndex}>
                                {operator.operatorName || 'Operator Unknown'} ({operator.networkType || 'Type Unknown'})
                                {opIndex !== location.operatorList.length - 1 ? ', ' : ''}
                              </span>
                            ))
                          ) : (
                            <span>No operator information available</span>
                          )}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p>No network information available</p>
                  )}
                </li>
              </ul>  */}
              <div className="row g-3">
                <div className="col-12 col-sm-6">
                  <label className='text-secondary fs-14 mb-1'>Data</label>
                  <p className='m-0'>{pack.volume || 'N/A'}</p>
                </div>
                <div className="col-12 col-sm-6">
                  <label className='text-secondary fs-14 mb-1'>Validity</label>
                  <p className='m-0'>
                    {pack.duration !== undefined ? `${pack.duration} Day${pack.duration !== 1 ? 's' : ''}` : 'N/A'}
                  </p>
                </div>
                <div className="col-12 col-sm-6">
                  <label className='text-secondary fs-14 mb-1'>Coverage</label>
                  <p className='m-0'>{pack.country?.name || 'N/A'}</p>
                </div>
                <div className="col-12 col-sm-6">
                  <label className='text-secondary fs-14 mb-1'>Plan Type</label>
                  <p className='m-0'>Data Only</p>
                </div>
                <div className="col-12 col-sm-6">
                  <label className='text-secondary fs-14 mb-1'>Network</label>
                  {Array.isArray(pack.location_network_list) && pack.location_network_list.length > 0 ? (
                    pack.location_network_list.map((location, locIndex) => (
                      <div key={locIndex}>
                        <p>{location.locationName || 'Unknown Location'}</p>
                        <p>
                          {Array.isArray(location.operatorList) && location.operatorList.length > 0 ? (
                            location.operatorList.map((operator, opIndex) => (
                              <span key={opIndex}>
                                {operator.operatorName || 'Operator Unknown'} ({operator.networkType || 'Type Unknown'})
                                {opIndex !== location.operatorList.length - 1 ? ', ' : ''}
                              </span>
                            ))
                          ) : (
                            <span>No operator information available</span>
                          )}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p>No network information available</p>
                  )}
                </div>
              </div>
            </div>
          </Carousel.Item>
        ))}
      </Carousel>
    </div>
  );
};

export default DashboardLeftContent;
