import { use, useContext, useEffect } from "react";
import { AuthContext } from "../auth.context.jsx";
import { login,register,getMe,logout } from "../services/auth.api.js";

export const useAuth = () => {

    const context = useContext(AuthContext)
    const {user,setUser,loading,setLoading} = context;
   
    const handleRegister = async ({username,email,password}) => {
        setLoading(true);
        try {
            const data = await register({username,email,password})
            setUser(data.user);
        } catch (error) {
            console.error("Error registering user:", error);
        } finally {
            setLoading(false);
        }
    }

    const handleLogin = async ({email,password}) => {
        setLoading(true);
        try {
            const data = await login({email,password});
            setUser(data.user);
        } catch (error) {
            console.error("Error logging in user:", error);
        } finally {
            setLoading(false);
        }
    }

    const handleGetMe = async () => {
        setLoading(true);
        try {
            const data = await getMe();
            setUser(data.user);
        } catch (error) {
            console.error("Error fetching user:", error);
        } finally {
            setLoading(false);
        }
    }

    const handleLogout = async () => {
        setLoading(true);
        try {
            const data = await logout();
            setUser(null);
        } catch (error) {
            console.error("Error logging out user:", error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
      
        const getAndSetUser = async () => {
            try {
                const data = await getMe()
                setUser(data.user)
            } catch (error) {
                console.error("Error fetching user:", error);
            } finally {
                setLoading(false);
            }
        };

        getAndSetUser();
    }, []);

    return {user,loading,handleRegister,handleLogin,handleGetMe,handleLogout}
}