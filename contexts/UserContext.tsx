import { createContext, useEffect, useState, type ReactNode } from "react";
import { Alert } from "react-native";
import { ID, type Models } from "react-native-appwrite";
import { account, functions } from "../lib/appwrite";

{/*
    Promise<void> =  means Func dont have the result right now, but it will 
    return <void> when its operation finishes         
*/}

{/* Creating Global User authentication context in React Native.
    that let the components in your app access the logged-in 
    user and authentication functions without passing props.
*/}

{/* 
    createContext() is a React function used to create a UserContext object.
    The object is used to share data across components without using props.
    It works like global data storage.
*/}

{/*
   Defines the type of user variable in Typescript
   Models.User  = user must have a structure of Appwrite User object
   OR null = it can be null also
            
*/}
type UserContextType = {
  user: Models.User | null;
  login: (email: string, password: string) => Promise<void>;
  register: ( name: string, email: string, password: string ) => Promise<void>;
  logout: () => void;
  sendOTP: (phone: string, password: string) => Promise<void>;
  verifyOTP: (code: string) => Promise<void>;
  authchecked: boolean;
};

{/* Create the UserContext
    UserProvider = a native component that will wrap around your app.
    user is a state variable that stores the logged-in User.
    authchecked tells us whether we have finished checking, if the user is already logged in.
*/}
export const UserContext = createContext<UserContextType | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Models.User | null>(null);
  const [authchecked, setAuthchecked] = useState<boolean>(false);

  // LOGIN FUNCTION
  {/*
    Request to create an EmailPasswordSession on the server.
    The request sends the email and password to Appwrite.
    Appwrite creates a login session if the details are correct.
    Request to get the response/data of the currently logged-in user.
*/}
  async function login(email: string, password: string): Promise<void> {
    try {
      await account.createEmailPasswordSession({ email, password,});
      const response = await account.get();
      setUser(response);

    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  // REGISTER FUNCTION
  {/*
    Create user account and Let the user log in.
    Create a new user account in Appwrite.
    ID.unique() creates a unique ID for the new user.
    Error:= if account creation fails, For example, password may be too short or
    the email may already be registered.
    */}
    
    async function register(name: string, email: string, password: string): Promise<void> {
       try { 
        await account.create({ userId: ID.unique(), email, password, name}); 
        await login(email, password); 
      } 
      catch (error: any) { 
        throw new Error(error.message); 
      } 
    }

  // LOGOUT FUNCTION
  {/*
    Alert with the typical CANCEL and OK buttons, alert contains 
    an array of objects with the following properties.
    It remove the user's active Login session from Appwrite, now 
    the server will no longer recognise the user as logged in.
    */}
  function logout(): void {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          onPress: () => console.log("Logout cancelled"),
          style: "cancel", // make the style Like cancel btn
        },

        {
          text: "OK",
          onPress: async () => {
            try {
              await account.deleteSession({
                sessionId: "current",
              });
              setUser(null);
              console.log("Logged out successfully");

            } catch (error: any) {
              console.log("Logout failed:", error.message);
            }
          },
        },
      ],//alert to be dismissed by tapping outside the alert.
      { cancelable: true }
    );
  }
  
  {/*
    
    First check to confirm that there is a Login user
    next, add or register the phone number into appwrite 
    user's account
    next step is to verify register the  phone-no and 
    current account ID as identity
  
  */}

  async function sendOTP( phone: string, password: string ): Promise<void> {
    try {
      if (!user) {
        throw new Error("Please log in first.");
      }
      await account.updatePhone({
        phone,
        password,
      });
      await account.createPhoneVerification();
    } catch (error: any) {
      throw new Error(error.message || "Could not send OTP.");
    }
  }

  {/*
    appwrite send the OPT or verification code on registered phone-no
    and the code is received by user throught SMS

    Once the OTP verified, runs or execute the appwrite delete Function 
    providing delete Func ID, empty JSON body scope 
    
    async: false = waits until the excution finish instead of returning 
    response

    Last, convert the response send back by appwrite Func into JavaScript
    object, and if the response is null, then retrun the empty object
  */}

  async function verifyOTP(code: string): Promise<void> {
  try {
    if (!user) {
      throw new Error("Please log in first.");
    }

    // Verify the phone number using the SMS code.
    await account.updatePhoneVerification({
      userId: user.$id,
      secret: code,
    });

    // Delete the authenticated account.
    const response = await functions.createExecution({
      functionId: "6af6d1d8000f4e685bbc",
      body: "{}",
      async: false,
    });

    const result = JSON.parse(response.responseBody || "{}");

    if (response.status !== "completed" || !result.success) {
      throw new Error(result.message || "Account deletion failed.");
    }

    setUser(null);
  } catch (error: any) {
    throw new Error(error.message || "Account deletion failed.");
  }
}
  // This Function is used to check if the user is already logged in
  // when the component Loads.
  async function getInitialUserValue(): Promise<void> {
    try {
      // Request to get data of the currently Logged-in user.
      const response = await account.get();
      setUser(response);

    } catch (error) {
      setUser(null);
    } 
    finally {
    {/*
        This runs regardless of whether the request succeeded or failed.
        False = checking authentication.
        True = check has finished.
    */}
      setAuthchecked(true);
    }
  }
  // useEffect runs when the UserProvider component First loads.
  useEffect(() => {
    getInitialUserValue();
  }, []);

{/*
   Any children inside <UserProvider> can access these Functions.
    ===========Any component can access===========
    user, login, register, logout, authchecked
*/}

  return (
    <UserContext.Provider value={{ user, login, register, logout, sendOTP, verifyOTP, authchecked }}>
      {children}
    </UserContext.Provider>
  );
}
