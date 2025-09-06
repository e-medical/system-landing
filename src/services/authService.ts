import Cookies from "js-cookie";

export const checkUser = () => {
    const token = Cookies.get('authToken');
    if (token){
        let userDetails = Cookies.get('userData');
        if (userDetails){
            userDetails = JSON.parse(userDetails);
            return userDetails;
        }
    }else {
        window.location.href = import.meta.env.VITE_AUTH_URL;
    }
}
