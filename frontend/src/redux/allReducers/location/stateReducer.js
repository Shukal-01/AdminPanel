import { SET_STATE } from "../../constant"

const stateData = []
export const stateReducer = (state = stateData, action) => {
    switch (action.type) {
        case SET_STATE:
            return action.data
        default:
            return state
    }
}
