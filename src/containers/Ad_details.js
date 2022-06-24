import React , {useState} from 'react'
import AddetailsSideMenu from '../components/Ad Details/AddetailsSideMenu'
import CrossIcon from '../components/Ad Details/AddetailsSideMenu'
import LoactionSlider from '../components/Ad Details/LoactionSlider'
import Perbar from '../components/Ad Details/Perbar'
import RelatedStoreSlider from '../components/Ad Details/RelatedStoreSlider'
import Trending_uptooff from '../components/Ad Details/Trending_uptooff'


function Ad_details() {

  const [first, setfirst] = useState('')
  const [state, setState] = React.useState(false);  

  const passData = (data) => {
   console.log(data);
   setfirst(data)
  };

  return (
    <>
     <Perbar/>
    <Trending_uptooff/>
    <LoactionSlider  passData ={passData} setState={setState}  />
    <RelatedStoreSlider passData ={passData} setState={setState} /> 
    <AddetailsSideMenu setState={setState} state={state} />
    </>
  )
}

export default Ad_details