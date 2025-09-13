import { useState, useRef, useEffect, useCallback } from "react";
import { useDispatch } from "react-redux";
import AuthService from "./appwrite/auth";
import {login, logout} from "./store/authSlice";
import "./App.css";
import { Footer, Header } from "./components";
import { useNavigate } from "react-router-dom";


function App() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // useEffect(() => {
  //   const authService = new AuthService();
  //   authService.getCurrentUser()
  //   .then((userData) =>{
  //       if(userData){
  //           dispatch(login({userData}));
  //       }
  //       else{
  //           dispatch(logout());
  //       }
  //   })
  //   .finally(() => setLoading(false));
  // }, []);

   useEffect(() => {
    const checkUser = async () => {
      try {
        const authService = new AuthService();
        const user = await authService.getCurrentUser();

        if (user) {
          dispatch(login(user)); // ✅ User store me daal do
        } else {
          dispatch(logout()); // ✅ Logout state clear karo
          navigate("/login"); // ✅ Redirect to login
        }
      } catch (error) {
        console.log("Not logged in, redirecting to login...");
        dispatch(logout());
        navigate("/login");
      } finally {
        setLoading(false); // ✅ Ab loading false kar do
      }
    }
    checkUser();
  }, [dispatch, navigate]);

  return !loading ? (
    <div className='min-h-screen flex flex-wrap content-between bg-gray-400'>
      <div className="w-full block">
        <Header />
        <main>

        </main>
        <Footer />
      </div>
    </div>
  ) : null
}

export default App;

