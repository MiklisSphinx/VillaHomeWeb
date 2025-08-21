import ProfilePic1 from './assets/Img1.png'
import ProfilePic2 from './assets/Img2.png'
import ProfilePic3 from './assets/Img3.png'

function FirstPage () {

    return(
        <div className="Container">
          <div className="FirstPage">
              <div className="LeftBox">
                <p className="Mini__Logo">Interior Design Agency .Kim</p>

                <h1 className="Innovative__Logo">Innovative Design For <br /> Living Room</h1>

                <div className="QUOTE__BUTTON">
                    <a href="">Get a Free Quote &#8594;</a>
                </div>
                 <a href=""><div className="ScrollDown"> &#8595;</div></a>
            </div>

            <div className="RightContainer">
                     <div className="TopIMG1Continaer">
                          <div className="IMG1">
                            <img src={ProfilePic1} alt="" />
                          </div>
                    </div>

                    <div className="ContainerButtom">
                        <div className="TopIMG2">
                             <img src={ProfilePic2} alt="" />

                    </div>

                    <div className="TopIMG2">
                         <img className='IMG3' src={ProfilePic3} alt="" />
                    </div>

                    </div>


            </div>
           
          
          </div>

          <section className="MiniMalist">
            <p>A minimalist space with neutral tones, natural light, and essential furniture- <br />designed for simplicity, openness, and modern comfort.</p>
            <button>See More</button>
          </section>


        

      



                
        </div>
    );


}

export default FirstPage