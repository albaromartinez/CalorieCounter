import  type {FormData} from '../types' ;

export type ActivityActions = {

};

type ActivityState = {
    activities: FormData[];
}

export const inicialState: ActivityState = {
    activities: []
};

export const ActivityReducer = (
    state: ActivityState=inicialState, 
    action: ActivityActions
) => {


    
};
