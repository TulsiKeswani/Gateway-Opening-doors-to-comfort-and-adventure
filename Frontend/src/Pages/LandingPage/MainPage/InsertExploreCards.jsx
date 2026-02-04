
import ExploreCard from './ExploreCard/ExploreCard';

export default function InsertExploreCards() {
    const explore = [
          {
            img: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0f/66/88/39/hotel-imperial-grand.jpg?w=1200&h=-1&s=1",
            heading: "Trending",
            para: "Discover the hottest destinations and stays that everyones talking about.",
        },
        {
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQU0I7dPIcOfvp0P_uZvhO3paS6JdH-qBffEQ&s",
            heading: "Campign",
            para: "Escape the city and sleep under the stars in peaceful nature.",
        },
          {
            img: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/599209845.jpg?k=45e09186831e69d4e82b14d0e6cdf4c329981a0241ff6b036b5223093742b9c9&o=&hp=1",
            heading: "Farms",
            para:"Experience rural life with cozy cottages and fresh morning air."
        },
           {
            img: "https://img.i-scmp.com/cdn-cgi/image/fit=contain,width=1024,format=auto/sites/default/files/d8/images/canvas/2023/10/13/1cd7362a-0c20-466a-bbf2-4ccdd0d98559_2c6bd473.jpg",
            heading: "Castles",
            para:"Stay like royalty in timeless castles full of stories and charm."
        },
           {
            img: "https://www.fodors.com/wp-content/uploads/2017/09/Plunge-Pools-Sandals-Royal-Caribbean.jpg",
            heading: "Amazing Pools",
            para:"Relax and unwind in luxurious pools with breathtaking views"
        },
           {
            img: "https://photos.travelmyth.com/blog/11316-reethifaru.jpg?width=1380",
            heading: "Beach Front",
            para:"Wake up to ocean waves and sunsets right outside your window."
        },
           {
            img: "https://www.serenestay.in/images/houseboats/1.jpg",
            heading: "Boats",
            para:"Drift into calm with floating stays surrounded by serene waters."
        },
           {
            img: "https://r1imghtlak.ibcdn.com/75a231d9-8570-4950-a37b-1177c4038ed2.jpg?&output-quality=75&downsize=342:189&crop=342:189;0,33&output-format=webp",
            heading: "Mountain",
            para:"Breathe in crisp air and enjoy breathtaking mountain views."
        },
           {
            img: "https://media.easemytrip.com/media/Blog/India/637073414728587272/637073414728587272dMZIPW.jpg",
            heading: "Historical Places",
            para:"Discover the charm of history through beautifully restored stays."
        },
           {
            img: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/27/c6/7e/caption.jpg?w=1200&h=-1&s=1",
            heading: "ski-in/out",
            para:"Glide through snow-covered slopes and cozy up by the fire."
        },
           {
            img: "https://assets.cntraveller.in/photos/6710f5011857cc3fe23dca5a/master/w_1600%2Cc_limit/Copy%2520of%2520DSC_0395.jpg",
            heading: "Resorts",
            para:"Luxurious comfort and endless leisure in stunning destinations."
        },
        {
            img: "https://i0.wp.com/theluxurytravelexpert.com/wp-content/uploads/2018/06/HEADER2-2.jpg?fit=1300%2C731&ssl=1",
            heading: "Tree House",
            para:"Live your childhood dream among the treetops in pure tranquility."
        },
        {
            img: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/508145716.jpg?k=35f98ae18cc17b40fb88dabb219e8a7f4c54f2d88c1215174f016ea35fe64728&o=&hp=1",
            heading: "Deserts",
            para:"Explore endless sand dunes, unique landscapes, and magical sunsets."
        },
         {
            img: "https://ik.imgkit.net/3vlqs5axxjf/TW-Asia/ik-seo/uploadedImages/Industry/Resorts/saudi-header-2401/Saudi-Arabia-welcomes-first-private-island-resort.jpg?tr=w-780%2Ch-440%2Cfo-auto",
            heading: "Islands",
            para:"Escape to tropical paradises with crystal waters and serene vibes."
        },
          {
            img: "https://cdn.sanity.io/images/ocl5w36p/prod5/205d84544383902036a26b190a54a6183df8463d-1280x1760.jpg?w=380",
            heading: "Luxury Stays",
            para:"Indulge in style, comfort, and unmatched hospitality."
        },
    ]
  return (
    <>
        {explore.map((card) => {
                return <ExploreCard img={card.img} heading={card.heading} para={card.para}></ExploreCard>
        })}
    </>
  )
}
