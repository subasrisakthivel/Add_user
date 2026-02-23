import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter} from "react-icons/fa";
function Contact(){
    return(
        <div className=" h-screen bg-[url('/src/assets/conpg.png')] bg-cover bg-center m-0 p-0">
            
            <h1 className="  text-2xl font-bold text-white p-10 ">Hey Hii</h1>
            <p  className="text-white p-10">Thanks for visiting......</p><br />
            <pre className="text-white text-center">Don't worry about <br />
                what i'm doing. Worry <br />
                about why you're <br />
                worried about what <br />
                i'm doing.
            </pre>
           <p className="text-gray-300 ">SUBASRI SAKTHIVEL</p>
           <p className="text-gray-300 ">6374304977</p>
           <p className="text-gray-300 ">subasrisakthivel@gmail.com</p>
           <p className="inline-block"><FaFacebook /><FaInstagram /><FaTwitter /></p>
            
           
            
        </div>
    );
}
export default Contact;