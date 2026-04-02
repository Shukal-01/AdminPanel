import { SET_ADMINS } from "../constant";

const admins = [];
export const subAdminReducer = (state = admins, action) => {
  switch (action.type) {
    case SET_ADMINS:
      return action.data.data;
    default:
      return state;
  }
};
