import {paperContent} from './dom.js'

export const state ={
    version: 'Version: 1.6.0 Live (Dec 2026)',
    countTextNote: 0,
    footerOn: true,
    action_stack: new Array(50).fill(null),
    current_action_index: -1
}



export function save_action_state(){
    state.action_stack.fill(null, state.current_action_index + 1);
    
    if(state.current_action_index === 49){
    state.action_stack.shift()
    state.current_action_index--;
}
    state.current_action_index++;
    state.action_stack[state.current_action_index] = paperContent.innerHTML;
}


export function undo(){
    if(state.current_action_index <= 0) return
    state.current_action_index--;
    paperContent.innerHTML=state.action_stack[state.current_action_index];
}

export function redo(){
    if(state.action_stack[state.current_action_index+1] === null) return
    state.current_action_index++;
    paperContent.innerHTML=state.action_stack[state.current_action_index];
    
}
