import { Suspense } from 'react'
import './App.css'
import DaisyNav from './Components/DaisyNav/DaisyNav'
import Navbar from './Components/Navbar/Navbar'
import PricingData from './Components/PricingData/PricingData'

const pricingPromise = fetch("/pricing.json").then(res => res.json())

function App() {


  return (
    <>
    <Navbar></Navbar>

    <DaisyNav></DaisyNav>

    <Suspense fallback = { <span className="loading loading-dots loading-md"></span>
 } >
      <PricingData pricingPromise ={pricingPromise}></PricingData>
    </Suspense>
    </>
  )
}

export default App
