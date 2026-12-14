import { useContext } from "react";
import { UserContext } from "../contexts/UserContext";

{/*
    creating a custom hook useUser() to make it clean, reusable, 
    and safe when accessing context in react, Instead of directly 
    use UserContext.

    useContext: a react hook that let components read data from 
    {Usercontext} = a container that contains all authentication 
    information and Functions.
    Throws an error if forget to wrap the app with Provider. 
*/}

export function useUser() {
const context = useContext(UserContext)
if(!context) {
    throw new Error('useUser must be used within a UserProvider');   
}
    return context
}