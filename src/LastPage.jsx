import COnst from './assets/Constra.png'



function FourthPage () {

    return(
            <div className="F_C">
              <div className="Parents">

                  <div className="Child1">
                    <div className="S_C">
                       <div className="S_CC">
                        <span></span>
                        <span></span>
                        <span></span>
                        <span></span>
                        <span></span>
                       </div>
                      <p>"I was very apprehensive at the <br /> beginning but Villa gained my <br /> trust and confidence as the <br /> project progressed and <br /> completed. I would hire them <br /> again to build another ADU."</p>

                       
                       <h1>Mark A</h1>
                       <label htmlFor="">
                        San Jose, CA
                       </label>
                    </div>
                  </div>


                <div className="Child2">
                    <div className="IMG_CO">
                        <img src={COnst} alt="ConsTraction" />
                    </div>
                </div>
              </div>
            </div>
      
    )

}

export default FourthPage