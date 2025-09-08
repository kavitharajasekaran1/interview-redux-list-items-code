const initialState = {
    numberOfCakes : 20

}

const cakeReducer = (state = initialState, action)=>{
    switch(action.type) {
        case 'ADD_CAKE': 
            return {
                ...state,
                numberOfCakes : action.payload
            }
        case 'REMOVE_CAKE':
            return {
                ...state,
                numberOfCakes : action.payload
            }    
        default:
        return state
    }
}

export default cakeReducer;