// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { createUserWithEmailAndPassword, getAuth, sendPasswordResetEmail, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { collection,doc, getDoc, getDocs, getFirestore, query, setDoc, where } from "firebase/firestore";
import firebase from "firebase/compat/app";
import { toast } from "react-toastify";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAWbz5S92dWaXnjzKfd8fXYnL9TEF6ZrSk",
  authDomain: "chat-app-js-d7798.firebaseapp.com",
  projectId: "chat-app-js-d7798",
  storageBucket: "chat-app-js-d7798.firebasestorage.app",
  messagingSenderId: "970044391978",
  appId: "1:970044391978:web:91e05a243d03493d7b3953",
  measurementId: "G-Y2WNCDJQX4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (username,email,password) => {
    try{
        const res = await createUserWithEmailAndPassword(auth,email,password);
        const user = res.user;
        await setDoc(doc(db,"users",user.uid),{
            id:user.uid,
            username:username.toLowerCase(),
            email,
            name:"",
            avatar:"",
            bio:"Hey, There iam using chat app",
            lastSeen:Date.now()
        })
        await setDoc(doc(db,"chats",user.uid),{
            chatsData:[]
        })

    }catch(error){
        console.error(error)
        toast.error(error.code.split("/")[1].split("-").join(" "))
    }
}

const login = async (email,password) =>{
    try{
        await signInWithEmailAndPassword(auth,email,password);
    }catch(error){
        console.error(error);
        toast.error(error.code.split("/")[1].split("-").join(" "));
    }
}

const logout = async () => {
    try{
        await signOut(auth);
    }catch(error){
        console.error(error);
        toast.error(error.code.split("/")[1].split("-").join(" "));
    }

}

const resetPass = async (email) => {
    if (!email) {
        toast.error("Enter your email")
        return null
    }
    try {
        const userRef = collection(db,'users')
        const q = query(userRef,where("email","==",email))
        const querySnap = await getDocs(q)
        if(!querySnap.empty) {
            await sendPasswordResetEmail(auth,email)
            toast.success("Reset Email")
        }
        else{
            toast.error("Email doesn't exists")
        }
    }catch(error) {
        console.error(error);
        toast.error(error.message)
        
    }
}

export {signup, login, logout, auth, db, resetPass}