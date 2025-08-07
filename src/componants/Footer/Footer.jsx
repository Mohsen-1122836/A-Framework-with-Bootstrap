import React from 'react'
import styIcon from '../Footer/Footer.module.css'
export default function Footer() {
    return <>
    {/* start footer  */}
        <footer className='nav-sty '>
            <div className='container py-5'>
                <div className="row g-4 ">
                    <div className="col-md-4 text-center">
                        <h3>LOCATION</h3>
                        <p>2215 John Daniel Drive</p>
                        <p>Clark, MO 65243</p>
                    </div>
                    <div className="col-md-4 text-center">
                        <h3>AROUND THE WEB</h3>
                        <div className='d-flex justify-content-center gap-2 mt-3'>
                            <div className={`${styIcon.icon}`}>
                                <a href="https://www.facebook.com/" className='text-decoration-none' target='_blank'>
                                    <i className='fab fa-facebook'></i>
                                </a>
                            </div>
                            <div className={`${styIcon.icon}`}>
                                <a href="https://www.x.com/" className='text-decoration-none' target='_blank'>
                                    <i className='fab fa-x-twitter'></i>
                                </a>
                            </div>
                            <div className={`${styIcon.icon}`}>
                                <a href="https://www.linkedin.com/" className='text-decoration-none' target='_blank'>
                                    <i className='fab fa-linkedin-in'></i>
                                </a>
                            </div>
                            <div className={`${styIcon.icon}`}>
                                <a href="https://www.google.com/" className='text-decoration-none' target='_blank'>
                                    <i className='fas fa-globe'></i>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4 text-center">
                        <h3>ABOUT FREELANCER</h3>
                        <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
                    </div>
                </div>
            </div>
            <div className='text-center f-bg  py-4'>Copyright © Your Website 2021</div>
        </footer>
    {/* end footer  */}

    </>
}
