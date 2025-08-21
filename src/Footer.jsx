
import { Icon } from "@iconify/react";

function Footer () {

    return(
        <div className="FF_C" id="FooterWarp">
             <div className="V_C">
                <div className="L_Ch1"><h1>VillaHome HQ</h1>

                     <p>123 Interior Lane, Manila, Philippines</p>
                     <p>📧 support@villahome.com</p>    
                     <p>📞 Phone: +63 900 123 4567</p>   

                     <div className="INFO">
                          <p> 🌐 Follow Us </p>
                        <div className="LOGO_INFO">
                          <Icon icon="ic:baseline-facebook" width="28" height="22" color="#1877f2" />
                            <Icon icon="mdi:instagram" width="28" height="22" color="#E4405F" />
                          <Icon icon="mdi:twitter" width="28" height="22" color="#1DA1F2" />
                            <Icon icon="mdi:linkedin" width="28" height="22" color="#0A66C2" />
                        </div>
    
                        </div>         
                </div>
             </div>


                     {/*SECOND CONTAINER FOOTER */}
                 <div className="V_C2">
                <div className="L_C"><h1 className="FOOTERSS">🚀 Getting Started</h1>
                <div className="FOOTERSSC">
                    <p>How It Works</p>
                     <p>Browse Collections</p>
                      <p>Delivery & Assembly</p>
                </div>
                </div>

               
             </div>
                           {/*THIRD CONTAINER FOOTER */}
                 <div className="V_C3">
                <div className="L_C"><h1 className="FOOTERSS">🔗 Quick Links</h1>
                   <div className="FOOTERSSC">
                    <p>About Us</p>
                     <p>Contact</p>
                      <p>Testimonials</p>
                      <p>Terms of Service</p>
                </div>
                </div>
             </div>
                       {/*FOURTH CONTAINER FOOTER */}
                 <div className="V_C4">
                <div className="L_C"><h1 className="FOOTERSS">💬 Support</h1>
                  <div className="FOOTERSSC">
                    <p>Chat with an Expert</p>
                     <p>Help Center</p>
                      <p>Track My Order</p>
                      <p>Return Policy</p>
                </div>
                </div>
             </div>
                       {/*FIFTH CONTAINER FOOTER */}
                 <div className="V_C5">
                <div className="L_C"><h1 className="FOOTERSS">NewsLetter</h1>
                  <div className="V_C5_C"><p>
                      Get Exclusive deal by <br /> signing up our <br /> NewsLetter
                    </p> <br /> <div className="B_CC"><button>Submit</button></div></div>
                        <input type="email" placeholder="Email" />                    
                </div>
             </div>

            
        </div>



  

    )


}

export default Footer