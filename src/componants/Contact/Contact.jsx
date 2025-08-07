import React from 'react'
import input from '../Contact/Contact.module.css'
export default function Contact() {
  return <>
    {/* start Contact section */}
    <section className='my-5 pt-5'>
      <div className='container d-flex  align-items-center flex-column '>
        <div className='titlePage py-3 '>
          <h2 className='py-2 text-clr '>conatct section</h2>
          <div className='star2 text-center'>
            <i className='fas fa-star '></i>
          </div>
        </div>
      </div>
      <div className='container'>
        <div className='d-flex flex-column  align-items-center p-3 w-50 mx-auto '>
          <input type="text" className={`w-100 py-3 my-3 ${input.contactIn} `} placeholder="userName" />
          <input type="text" className={`w-100 py-3 my-3 ${input.contactIn} `} placeholder="userAge" />
          <input type="email" className={`w-100 py-3 my-3 ${input.contactIn} `} placeholder="userEmail" />
          <input type="password" className={`w-100 py-3 my-3 ${input.contactIn} `} placeholder="userPassword" />
          <button className='bg-vip text-white border-0 p-2 rounded-3 my-3 me-auto '>Send Massage </button>
        </div>
      </div>
    </section>
    {/* end Contact section */}
  </>
}
