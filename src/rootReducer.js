import cakeReducer from "./Cake/cakeReducer";
import { combineReducers} from 'redux'
import IceCreamReducer from "./IceCream/IceCreamReducer";

const rootReducer = combineReducers({

    cakes : cakeReducer,
    iceCreams : IceCreamReducer
})

export default rootReducer;