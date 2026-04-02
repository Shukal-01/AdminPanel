import { put, takeEvery } from "redux-saga/effects";
import {
  ADMINS,
  CITY,
  COUNTRY,
  ROLES,
  SET_ADMINS,
  SET_CITY,
  SET_COUNTRY,
  SET_ROLES,
  SET_STATE,
  STATE,
} from "./constant";
import { baseUrl } from "../data/Urls";
import globalVariable from "../data/globalVariable";

function* rolesList() {
  try {
    const url = `${baseUrl}/admin/roles/getAll`;

    let data = yield fetch(url, {
      headers: new Headers({
        Authorization: `Bearer ${globalVariable.accessToken}`,
      }),
    });
    data = yield data.json();
    yield put({ type: SET_ROLES, data });
  } catch (error) {
    // console.log(error.message)
  }
}
function* adminsList() {
  try {
    const url = `${baseUrl}/admin/subadmin/getAll`;

    let data = yield fetch(url, {
      headers: new Headers({
        Authorization: `Bearer ${globalVariable.accessToken}`,
      }),
    });
    data = yield data.json();
    yield put({ type: SET_ADMINS, data });
  } catch (error) {
    // console.log(error.message)
  }
}

function* countryList() {
  try {
    const url = `${baseUrl}/admin/country/getAll`;

    let data = yield fetch(url, {
      headers: new Headers({
        Authorization: `Bearer ${globalVariable.accessToken}`,
      }),
    });
    data = yield data.json();
    yield put({ type: SET_COUNTRY, data });
  } catch (error) {
    // console.log(error.message)
  }
}
function* stateList() {
  try {
    const url = `${baseUrl}/admin/state/getAll`;

    let data = yield fetch(url, {
      headers: new Headers({
        Authorization: `Bearer ${globalVariable.accessToken}`,
      }),
    });
    data = yield data.json();
    yield put({ type: SET_STATE, data });
  } catch (error) {
    // console.log(error.message)
  }
}
function* cityList() {
  try {
    const url = `${baseUrl}/admin/city/getAll`;

    let data = yield fetch(url, {
      headers: new Headers({
        Authorization: `Bearer ${globalVariable.accessToken}`,
      }),
    });
    data = yield data.json();
    yield put({ type: SET_CITY, data });
  } catch (error) {
    // console.log(error.message)
  }
}

function* SagaData() {
  yield takeEvery(ROLES, rolesList);
  yield takeEvery(ADMINS, adminsList);
  yield takeEvery(COUNTRY, countryList);
  yield takeEvery(STATE, stateList);
  yield takeEvery(CITY, cityList);
}

export default SagaData;
