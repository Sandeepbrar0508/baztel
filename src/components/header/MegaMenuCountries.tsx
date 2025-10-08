import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { RootState,AppDispatch } from "../../store/store";
import useRegional from "@/hocks/useRegional";
import useHeaderCountries from "@/hocks/useHeaderCountries";
import { setSelectedCountry } from '@/store/slices/countrySlice';

interface MegaMenuCountriesProps {
  setDropdownVisible: React.Dispatch<React.SetStateAction<boolean>>;
}

const MegaMenuCountries: React.FC<MegaMenuCountriesProps> = ({ setDropdownVisible }) => {
  const router = useRouter();
  const countries = useHeaderCountries();
  const regional = useRegional();
  const dispatch = useDispatch<AppDispatch>();

  const handleCountryClick = (country?: any) => {
    if (country) {
      dispatch(setSelectedCountry(country));
      localStorage.setItem("selectedCountry", JSON.stringify(country));
    }
    setDropdownVisible(false); 
  };

  // const convertToEsimSlug = (name: string) => {
  //   return `esim-${name
  //     .toLowerCase()
  //     .replace(/\s+/g, '-')           // Replace spaces with hyphens
  //     .replace(/[^\w-]+/g, '')        // Remove non-alphanumeric characters except hyphens
  //   }`;
  // };
  

  return (
      <div className="">
        <div className="row g-3">
          <div className="col-md-12">
            <div className="mega-menu-outer d-flex g-3">
              <div className="mega-menu-left">
                <div className="mega-menu-title">Regional eSIM Plans</div>
                <ul className="mega-menu-ul">
                  {regional.length > 0 ? (
                    regional.map((region, index) => (
                      <>
                        <Link
                          key={index}
                          href={`/esim-plans/${encodeURIComponent(
                            region.slug
                          )}`}
                          passHref
                          onClick={() => handleCountryClick(region)}

                        >
                          <li key={index}>
                            {region.name}
                            {region.is_fiveg ? (
                              <span className="fiveg-span">5G</span>
                            ) : (
                              ""
                            )}
                          </li>
                        </Link>
                      </>
                    ))
                  ) : (
                    <li>No data</li>
                  )}
                </ul>
              </div>
              <div className="mega-menu-right">
                <div className="mega-menu-title">Popular Travel eSIM Plans</div>
                <div className="mega-menu-ul-outer">
                  <ul className="mega-menu-ul">
                    <div className="row">
                      {countries.length > 0 ? (
                        countries.map((country, index) => (
                          <div className="col-md-3" key={index}>
                            <li>
                              <Link
                                key={index}
                                href={`/esim-plans/${encodeURIComponent(
                                  country.slug
                                )}`}
                                passHref
                                onClick={() => handleCountryClick(country)}
                              >
                                <span>
                                  <img
                                    src={country.flag}
                                    alt="country-flag"
                                    style={{ height: "17px", width: "16px" }}
                                  />
                                  {country.name}
                                </span>
                                <i className="fa-solid fa-chevron-right"></i>
                              </Link>
                            </li>
                          </div>
                        ))
                      ) : (
                        <p>No countries available.</p>
                      )}
                    </div>
                  </ul>
                </div>
              </div>
            </div>
            <Link className="all-destinations-a" 
              href="/all-destination" 
              passHref
              onClick={() => handleCountryClick()}
            >
              All 130+ Destinations{" "}
              <i className="fa-solid fa-chevron-right"></i>
            </Link>
          </div>
        </div>
      </div>
  );
};

export default MegaMenuCountries;
