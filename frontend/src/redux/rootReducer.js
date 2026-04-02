import { combineReducers } from "redux";
import { roleReducer } from "./allReducers/roleReducer";
import { subAdminReducer } from "./allReducers/subAdminReducer";
import { countryReducer } from "./allReducers/location/countryReducer";
import { stateReducer } from "./allReducers/location/stateReducer";
import { cityReducer } from "./allReducers/location/cityReducer"; 

export default combineReducers({
  roleReducer,
  subAdminReducer,
  countryReducer,
  stateReducer,
  cityReducer, 
});
