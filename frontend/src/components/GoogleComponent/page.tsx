import { useGoogleLogin } from "@react-oauth/google"
import { useRouter } from 'next/navigation';
import google from "../../../public/google.svg"
import Image from 'next/image';
import { googleAuth } from "@/store/slices/authSlice";
import { useAppDispatch } from "@/store/hooks";
import { toast } from "react-toastify";

const GoogleComponent = () => {
    const router = useRouter();
 const dispatch = useAppDispatch();
   const responseGoogle = async(authResult:any) => {
    try {
      if (authResult["code"]) {
        const response = await dispatch(googleAuth(authResult["code"])).unwrap();
         toast.success(response.message)
        const role = localStorage.getItem("role");
         setTimeout(() => {
          if(role === "developer"){
          router.push("/dashboard")
          }else{
            router.push("/login")
          }
      }, 1000);
      }
    } catch (error) {
    console.log(error,"error");
    }
  };
    
    const login = useGoogleLogin({
        flow:"auth-code",
        onSuccess:responseGoogle,
        onError:responseGoogle,
    })
  return (
    <>
      <button type="button" onClick={login}>
   <Image src={google} alt="google" width={24} height={24} />
    <span className="d-none d-sm-inline-block"> Google</span>
  </button>
    </>
  )
}

export default GoogleComponent