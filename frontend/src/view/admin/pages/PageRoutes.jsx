/* eslint-disable react/prop-types */
import { lazy, Suspense } from "react";
import { useParams } from "react-router-dom";
import { Loader2 } from "../../../components/loader/Loader2";
import { bgColor } from "../../../styles/colour";  

// ------------------------------------
const Dashboard = lazy(() => import("./Dashboard/Dashboard"));
const Subadmins = lazy(() => import("./subadmins/Subadmins"));
const Country = lazy(() => import("./location/country/Country"));
const State = lazy(() => import("./location/state/State"));
const City = lazy(() => import("./location/city/City"));
// ------------------------------------
const Page2 = lazy(() => import("./page2/Page2"));

const HandleNavigation = ({ path, element }) => {
  const { page } = useParams();

  return <>{page === path && element}</>;
};

export const PageRoutes = () => {
  return (
    <div
      className="p-4 gRow gContent PageRoutes "
      style={{ backgroundColor: bgColor.bodyWhite }}
    >
      <div className="gDflex gDcol h-100">
        <Suspense fallback={<Loader2 />} className="ok">
          {/* -------------------------------- */}
          <HandleNavigation path={"dashboard"} element={<Dashboard />} />
          <HandleNavigation path={"subadmin"} element={<Subadmins />} />

          <HandleNavigation path={"countries"} element={<Country />} />
          <HandleNavigation path={"states"} element={<State />} />
          <HandleNavigation path={"city"} element={<City />} />

          {/* -------------- > >  */}

          {/* <HandleNavigation path={"adds"} element={<Adds />} /> */}

          {/* -------------- < <  */} 
          {/* -------------------------------- */}
          <HandleNavigation path={"page2"} element={<Page2 />} />
        </Suspense>
      </div>
    </div>
  );
};
