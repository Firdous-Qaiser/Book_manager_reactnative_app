import { Client, Account, Avatars, Databases, Storage, Functions } from 'react-native-appwrite';

{/*
================Package vs Library========================
        Package = You install in your project, Example# react-native-appwrite 
        is a package Let your react-native to communicate with backend appwrite.
        Libraray = Something you use in your code, Example# Account, databases
        Funcs that helps you to communicate. 

First, create Lib root directory, after, create setup File to register 
appWrite for backend support.
Create an instance (object) of classes, named as Client, Account, and Avatars
With Export Keyword, that means other modules can use them Later.
client (object) passed as a parameters to Account, and so on.

*/}
export const client = new Client()
    .setProject("6aa33cc0000f5efbbfb4")
    .setEndpoint("https://fra.cloud.appwrite.io/v1");

export const account = new Account(client)
export const databases = new Databases(client)
export const functions = new Functions(client)
export const storage = new Storage(client)

