const inititalState ={
    numberOfIceCreams : 54
}

const IceCreamReducer = (state = inititalState, action)=> {
    switch(action.type) {
        case 'ADD_ICECREAME':
            return {
                ...state,
                numberOfIceCreams : action.payload
            }
        case 'REMOVE_ICECREAME':
            return {
                ...state,
                numberOfIceCreams : action.payload
            }    

         default:
            return state;   
    }
}

export default IceCreamReducer;