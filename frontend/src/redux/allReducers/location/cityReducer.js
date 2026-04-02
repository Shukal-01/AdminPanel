import { SET_CITY } from "../../constant"

const cityData = []
export const cityReducer = (state = cityData, action) => {
    switch (action.type) {
        case SET_CITY:
            return action.data
        default:
            return state
    }
}
