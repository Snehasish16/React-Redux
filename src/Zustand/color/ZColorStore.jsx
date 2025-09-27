import {create} from 'zustand'
export const useColor = create((set) => {
    return {
        color:"black",
        redColor: () =>
            set(() => {
                return {
                    color:"red"
                }
            }),
        greenColor: () =>
            set(() => ({
                    color:"green"
            })),
        blueColor: () =>
            set(() => ({
                    color:"blue"
            }))
        
    };
});