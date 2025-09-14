import React from 'react'

function Home() {
  return (
    <>
      <div className='banner'>
        <img src="https://pn-paul.netlify.app/image/slider1.jpg" alt="" className='w-100' />
      </div>
      <div className='container'>
        <h2 className='a'>Welcome To <b style={{color:"orange"}}>FIRST FIDDLE</b> </h2>
        <br />
        <div className='row'>
          <div className='col-md-7'>
            <p className='b'>First Fiddle Restaurants, one of India's most prominent F&B companies in the casual dining sector, is headed by Priyank Sukhija. Starting the journey from Lazeez Affair in 1999 to Miso Sexy and Bougie in 2022, we have created wave after wave in the industry with over 30+ restaurants, brands, and franchises across India.</p>

            <div className='text-center'>
              <button className='btn btn-warning btn-lg'>Read More...</button>

            </div>

          </div>
          <div className='col-md-5 text-center'>
            <img src="https://pn-paul.netlify.app/image/first.jpg" alt="img" className='imag12' />

          </div>

        </div>

      </div>
      {/* container */}
    </>
  )
}

export default Home
