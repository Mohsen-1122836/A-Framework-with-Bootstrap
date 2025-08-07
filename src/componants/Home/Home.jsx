import React from 'react'
import heroImg from '../../assets/hero.svg'
import style from '../Home/Home.module.css'
export default function Home() {
  return <>
    {/* start Home section */}
    <section className='bg-vip overflow-hidden'>
      <div className='container my-5 vh-100 d-flex justify-content-center align-items-center flex-column'>
        <img src={heroImg} className={style.imgSty} alt="hero-image" />
        <div className='titlePage py-3'>
          <h2 className='py-2'>start Framework</h2>
          <div className='star text-center'>
            <i className='fas fa-star '></i>
          </div>
        </div>
        <p>Graphic Artist - Web Designer - Illustrator</p>
      </div>
    </section>
    {/* end Home section */}

  </>
}
