import { SET_COUNTRY } from "../../constant"

const countryData = []
export const countryReducer = (state = countryData, action) => {
    switch (action.type) {
        case SET_COUNTRY:
            return action.data
        default:
            return state
    }
}
