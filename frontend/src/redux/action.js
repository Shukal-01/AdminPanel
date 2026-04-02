import {
  ADMINS, 
  CITY,
  COUNTRY,
  ROLES,
  STATE, 
} from "./constant";

export function getRolesList() {
  return {
    type: ROLES,
  };
}

export function getAdminsList() {
  return {
    type: ADMINS,
  };
}

export function getCountryList() {
  return {
    type: COUNTRY,
  };
}
export function getStateList() {
  return {
    type: STATE,
  };
}
export function getCityList() {
  return {
    type: CITY,
  };
}
