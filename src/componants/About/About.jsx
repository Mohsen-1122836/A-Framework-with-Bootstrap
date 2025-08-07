import React from 'react'

export default function About() {
  return <>
    {/* start About section */}
    <section className='bg-vip overflow-hidden'>
      <div className='container my-5 vh-100 d-flex justify-content-center align-items-center flex-column'>
        <div className='titlePage py-3'>
          <h2 className='py-2'>about component</h2>
          <div className='star text-center'>
            <i className='fas fa-star '></i>
          </div>
        </div>
        <div className='row p-5'>
          <div className="col-lg-6">
            <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including
              HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
          </div>
          <div className="col-lg-6">
            <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including
              HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
          </div>
        </div>
      </div>
    </section>
    {/* end About section */}
  </>
}
