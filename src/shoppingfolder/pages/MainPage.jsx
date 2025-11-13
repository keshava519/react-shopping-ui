import React, {useState} from 'react'
import Header from '../components/Header'
import Banner from '../components/Banner'
import Collections from '../components/Collections'
import Womencollections from '../components/Womencollections'
import Footer from '../components/Footer'
import { Gents, Ladies } from '../data'

const MainPage = () => {
const [gentsData, setGentsData] = useState(Gents);
const [womenData, setWomenData] = useState(Ladies);
  console.log(womenData);
  return (
    <div>
      <Header />
      <Banner />
      <Collections gentsData={gentsData} />
      <Womencollections womenData={womenData} />
      <Footer />
    </div>
  )
}

export default MainPage
