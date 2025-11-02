"use client";
import {
  PrevButton,
  NextButton,
  usePrevNextButtons
} from './EmblaCarouselArrowButtons'
import useEmblaCarousel from 'embla-carousel-react'
import Game1 from "@/public/game/game1.jpg";
import Game2 from  "@/public/game/game2.jpg";
import Game3 from  "@/public/game/game3.jpg";
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const GameCardData = [
  {
    id: 1,
    title: "BBHin Day 66: Mridul in the Middle",
    image: Game1,
    followers: 30,
  },
  {
    id: 2,
    title: "Game Title 2",
    image: Game2,
    followers: 35,
  },
  {
    id: 3,
    title: "Game Title 3",
    image: Game3,
    followers: 35,
  },
  {
    id: 4,
    title: "Game Title 4",
    image: Game1,
    followers: 35,
  },
  {
    id: 5,
    title: "Game Title 5",
    image: Game2,
    followers: 35,
  },
  {
    id: 6,
    title: "Game Title 6",
    image: Game3,
    followers: 55,
  },
  {
    id: 7,
    title: "Game Title 7",
    image: Game1,
    followers: 30,
  },
  {
    id: 8,
    title: "Game Title 8",
    image: Game2,
    followers: 35,
  },
  {
    id: 9,
    title: "Game Title 9",
    image: Game3,
    followers: 35,
  },
  {
    id: 10,
    title: "Game Title 10",
    image: Game1,
    followers: 35,
  },
  {
    id: 11,
    title: "Game Title 11",
    image: Game2,
    followers: 35,
  },
  {
    id: 12,
    title: "Game Title 12",
    image: Game3,
    followers: 55,
  },

];

const SLIDE_SPACING = '1rem';
const SLIDE_SPACING_SM = '1.6rem';
const SLIDE_SPACING_LG = '2rem';

const EmblaCarousel = (props) => {

  
  const { options } = props
  const [emblaRef, emblaApi] = useEmblaCarousel(options)
  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick
  } = usePrevNextButtons(emblaApi)

  return (
    <section className="py-10 bg-primary text-white">
      <div className="relative">
        <div className="flex flex-row justify-between items-center">
          <h1 className="text-xl md:text-3xl">Popular on Pocket FM</h1>
          {/* --- Desktop-only Text --- */}
          <span className="hidden sm:block text-white">
            <PrevButton
              onClick={onPrevButtonClick}
              disabled={prevBtnDisabled}
              className="embla__button"
            />
            <NextButton
              onClick={onNextButtonClick}
              disabled={nextBtnDisabled}
              className="embla__button"
            />
          </span>
        </div>

        {/* .embla__viewport */}
        <div className="w-full overflow-hidden"  ref={emblaRef}>
          <div className={`
          flex
          ml-[-${SLIDE_SPACING}]
          md:ml-[-${SLIDE_SPACING_SM}]
          xl:ml-[-${SLIDE_SPACING_LG}]
        `}>
            {GameCardData.map((item) => {
              return (
                <Link  key ={item.id} className="
                min-w-0 
                flex-none
                w-1/2
                xl:w-1/5
                ml-[15px]
                pl-[${SLIDE_SPACING}]
                md:pl-[${SLIDE_SPACING_SM}]
                xl:pl-[${SLIDE_SPACING_LG}]
                relative // Add relative if you want to use z-index or absolute positioning for overlay
                cursor-pointer // Indicates it's interactive
                transition-all duration-300 ease-in-out // Smooth transition for hover effects
                hover:scale-105 // Example: makes the card slightly larger
                hover:shadow-lg // Example: adds a larger shadow
                hover:shadow-blue-500/50 // Example: adds a colored shadow
                hover:z-10 // Example: brings the hovered card to the front
                "
                  href="/detailPage"
                  onClick={() => {
                   router.push('/detailPage');
                  }}>
                  <div className="relative w-full h-[200px] overflow-hidden rounded-xl">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill={true}          // This makes the image fill the parent <div>
                      className="object-cover" // 'object-cover' works here as you'd expect
                    />
                  </div>
                  <div className="">
                    <div className="mt-2 flex flex-col gap-1">

                      {/* This uses the dynamic item.title */}
                      <span className="text-fm-tertiary line-clamp-1 text-l block text-left">
                        {item.title}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}

          </div>
        </div>
        <hr className="border-gray-800 mt-[40px]" />
      </div>
    </section>
  )
}

export default EmblaCarousel