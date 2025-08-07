import { useState } from 'react'
import portfolioImg1 from '../../assets/imgi_1_poert1.png'
import portfolioImg2 from '../../assets/imgi_2_port2.png'
import portfolioImg3 from '../../assets/imgi_3_port3.png'
import imgInfo from '../Portfolio/Portfolio.module.css'
import imgInfo2 from '../Portfolio/Portfolio.module.css'
import newLayer from '../Portfolio/Portfolio.module.css'
export default function Portfolio() {
  const [showLayer, setShowLayer] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  function getImg(image) {
    setShowLayer(true);
    setSelectedImage(image);
  }

  function hiddenImg() {
    setShowLayer(false);
    setSelectedImage(null);
  }
  return <>
    {/* start Portfolio section */}
    <section className='mt-5 pt-5  position-relative'>
      <div className='d-flex  align-items-center flex-column '>
        <div className='titlePage py-3 '>
          <h2 className='py-2 text-clr '>portfolio component</h2>
          <div className='star2 text-center'>
            <i className='fas fa-star '></i>
          </div>
        </div>
      </div>
      <div className='container'>
        <div className="row g-5 pb-4">
          <div className="col-md-6 col-lg-4">
            <div onClick={() => getImg(portfolioImg1)} className={`${imgInfo2.inner} position-relative`}>
              <img src={portfolioImg1} className='w-100 rounded-4' alt="" />
              <div className={`${imgInfo.layer} rounded-4 d-flex align-items-center justify-content-center`}>
                <i className='fas fa-plus fa-7x fw-bold'></i>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-lg-4">
            <div onClick={() => getImg(portfolioImg2)} className={`${imgInfo2.inner} position-relative`}>
              <img src={portfolioImg2} className='w-100 rounded-4' alt="" />
              <div className={`${imgInfo.layer} rounded-4 d-flex align-items-center justify-content-center`}>
                <i className='fas fa-plus fa-7x fw-bold'></i>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-lg-4">
            <div onClick={() => getImg(portfolioImg3)} className={`${imgInfo2.inner} position-relative`}>
              <img src={portfolioImg3} className='w-100 rounded-4' alt="" />
              <div className={`${imgInfo.layer} rounded-4 d-flex align-items-center justify-content-center`}>
                <i className='fas fa-plus fa-7x fw-bold'></i>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-lg-4">
            <div onClick={() => getImg(portfolioImg1)} className={`${imgInfo2.inner} position-relative`}>
              <img src={portfolioImg1} className='w-100 rounded-4' alt="" />
              <div className={`${imgInfo.layer} rounded-4 d-flex align-items-center justify-content-center`}>
                <i className='fas fa-plus fa-7x fw-bold'></i>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-lg-4">
            <div onClick={() => getImg(portfolioImg2)} className={`${imgInfo2.inner} position-relative`}>
              <img src={portfolioImg2} className='w-100 rounded-4' alt="" />
              <div className={`${imgInfo.layer} rounded-4 d-flex align-items-center justify-content-center`}>
                <i className='fas fa-plus fa-7x fw-bold'></i>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-lg-4">
            <div onClick={() => getImg(portfolioImg3)} className={`${imgInfo2.inner} position-relative`}>
              <img src={portfolioImg3} className='w-100 rounded-4 ' alt="" />
              <div className={`${imgInfo.layer} rounded-4 d-flex align-items-center justify-content-center`}>
                <i className='fas fa-plus fa-7x fw-bold'></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div onClick={hiddenImg} className={`${newLayer.infoImg} mt-5 pt-3 ${showLayer ? 'd-flex' : 'd-none'} align-items-center justify-content-center `}>
        {selectedImage && (
          <img src={selectedImage} className='w-45 rounded-4' alt="Preview" />
        )}      </div>
    </section>
    {/* end Portfolio section */}
  </>
}
