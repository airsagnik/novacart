import './App.css'
import { BiFridge } from "react-icons/bi";
import { FaMobileScreenButton } from "react-icons/fa6";
import { PiTelevisionFill } from "react-icons/pi";
import { LiaLaptopSolid } from "react-icons/lia";
import { TbAirConditioning } from "react-icons/tb";
import { GiCooler } from "react-icons/gi";
import { PiFanFill } from "react-icons/pi";
import { MdSoupKitchen } from "react-icons/md";
import { TbMicrowaveFilled } from "react-icons/tb";
import { IoMdTabletPortrait } from "react-icons/io";
import { GiWashingMachine } from "react-icons/gi";






import AppBar from './features/uikit/components/AppBar/AppBar.tsx'
import CardWithTitleAndIcon from './features/uikit/components/Cards/CardWithIconAndTitle.tsx'
import CarouselWithButtonAndIndicator from './features/uikit/components/carousel/carouselWithButtonAndIndicator.tsx'
import type { CarousalItem } from './features/uikit/components/carousel/carouselWithButtonAndIndicator.tsx'
import MultiImageCarouselWithButton from './features/uikit/components/carousel/MultiImageCarouselWithButton.tsx'
import CardWithImageAndText from './features/uikit/components/Cards/CardWithImageAndText.tsx';
import AutoCarousalWithHeadingText from './features/uikit/components/carousel/AutoCarousalWithHeadingText.tsx';
import SingleCardScrollCarousal from './features/uikit/components/carousel/SingleCardScrollCarousal.tsx';
import ExclusiveDealsCard from './features/uikit/components/Cards/ExclusiveDeals.tsx';
function App() {
  const data : CarousalItem[] = [
   {imageUrl : "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",navigationUrl : "/home"},
   {imageUrl : "https://images.unsplash.com/photo-1550009158-9ebf69173e03?q=80&w=901&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",navigationUrl : "/home"},
   {imageUrl : "https://images.unsplash.com/photo-1504233529578-6d46baba6d34?q=80&w=874&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",navigationUrl : "/home"},
   {imageUrl : "https://images.unsplash.com/photo-1600256698889-61ff2cd73cd8?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",navigationUrl : "/home"},
   {imageUrl : "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",navigationUrl : "/home"},
  ]

  const bankoffercards : React.ReactNode[] = [
    <CardWithImageAndText/>,
    <CardWithImageAndText/>,
    <CardWithImageAndText/>,
    <CardWithImageAndText/>,
    <CardWithImageAndText/>,
    <CardWithImageAndText/>,
    <CardWithImageAndText/>,
    <CardWithImageAndText/>,
    <CardWithImageAndText/>,
    <CardWithImageAndText/>,

  ]

  const cardItem :React.ReactNode[] = [

    <CardWithTitleAndIcon title='Fridge' Icon={BiFridge}/>,
    <CardWithTitleAndIcon title='Mobile' Icon={FaMobileScreenButton}/>,
    <CardWithTitleAndIcon title='Television' Icon={PiTelevisionFill}/>,
    <CardWithTitleAndIcon title='Laptops' Icon={LiaLaptopSolid}/>,
    <CardWithTitleAndIcon title='Air conditioners' Icon={TbAirConditioning}/>,
    <CardWithTitleAndIcon title='Coolers' Icon={GiCooler}/>,
    <CardWithTitleAndIcon title='Fans' Icon={PiFanFill}/>,
    <CardWithTitleAndIcon title='Kitchen' Icon={MdSoupKitchen}/>,
    <CardWithTitleAndIcon title='Microwaves' Icon={TbMicrowaveFilled}/>,
    <CardWithTitleAndIcon title='Tablets' Icon={IoMdTabletPortrait}/>,
    <CardWithTitleAndIcon title='Washing Machines' Icon={GiWashingMachine}/>,
  ]

  const offers : React.ReactNode[] = [
    <ExclusiveDealsCard title='Croma 109cm Qled 4k Ultra Hd smart' discountedPrice='20,490' actualPrice='28,500' ratings='5.0' imageUrl='https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Entertainment/Television/Images/317116_0_CjLBTTZU0.png?updatedAt=1767616646913?tr=w-720' />,
    <ExclusiveDealsCard title='Croma 109cm Qled 4k Ultra Hd smart' discountedPrice='20,490' actualPrice='28,500' ratings='3.5' imageUrl='https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Entertainment/Television/Images/317116_0_CjLBTTZU0.png?updatedAt=1767616646913?tr=w-720' />,
    <ExclusiveDealsCard title='Croma 109cm Qled 4k Ultra Hd smart' discountedPrice='20,490' actualPrice='28,500' ratings='4.8' imageUrl='https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Entertainment/Television/Images/317116_0_CjLBTTZU0.png?updatedAt=1767616646913?tr=w-720' />,
    <ExclusiveDealsCard title='Croma 109cm Qled 4k Ultra Hd smart' discountedPrice='20,490' actualPrice='28,500' ratings='2.1' imageUrl='https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Entertainment/Television/Images/317116_0_CjLBTTZU0.png?updatedAt=1767616646913?tr=w-720' />,
    <ExclusiveDealsCard title='Croma 109cm Qled 4k Ultra Hd smart' discountedPrice='20,490' actualPrice='28,500' ratings='3.6' imageUrl='https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Entertainment/Television/Images/317116_0_CjLBTTZU0.png?updatedAt=1767616646913?tr=w-720' />,
    <ExclusiveDealsCard title='Croma 109cm Qled 4k Ultra Hd smart' discountedPrice='20,490' actualPrice='28,500' ratings='5.0' imageUrl='https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Entertainment/Television/Images/317116_0_CjLBTTZU0.png?updatedAt=1767616646913?tr=w-720' />,
    <ExclusiveDealsCard title='Croma 109cm Qled 4k Ultra Hd smart' discountedPrice='20,490' actualPrice='28,500' ratings='5.0' imageUrl='https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Entertainment/Television/Images/317116_0_CjLBTTZU0.png?updatedAt=1767616646913?tr=w-720' />,
    <ExclusiveDealsCard title='Croma 109cm Qled 4k Ultra Hd smart' discountedPrice='20,490' actualPrice='28,500' ratings='5.0' imageUrl='https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Entertainment/Television/Images/317116_0_CjLBTTZU0.png?updatedAt=1767616646913?tr=w-720' />,


  ];

  return (

    <div>
      <AppBar/>
      <CarouselWithButtonAndIndicator carousalItem={data}/>
      <MultiImageCarouselWithButton items={cardItem}/>
      <AutoCarousalWithHeadingText headerText='Exciting Bank offers for you' items={bankoffercards}/>
      <SingleCardScrollCarousal headerText='Croma exclusive hidden deals' items={offers}/>
       
    </div>
  )
}

export default App
