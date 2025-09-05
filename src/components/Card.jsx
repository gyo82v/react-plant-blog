import { FaRegHeart, FaHeart } from "react-icons/fa";
import { BsThreeDotsVertical } from "react-icons/bs";


export default function Card({data, set}){
    const {header, imageUrl, authorImageUrl, likes, description, name, liked} = data
    //tailwind
    const container = `w-80 rounded-lg shadow-lg transition-shadow duration-400 ease-in-out
                       hover:shadow-xl`
    const section1 = `flex my-3 items-center px-4`
    const section2 = `px-4`
    const section3 = `px-4 flex items-center p-4 border-t border-slate-300 `

    const imgPlant = `rounded-t-lg opacity-80 hover:opacity-100`
    const imgPerson = `rounded-full h-10 w-10 mr-2`
    const nameStl = `text-slate-400 mr-auto`
    const h2 = `text-lg font-semibold text-slate-600 `
    const likesStl = `mr-auto text-slate-400 `
    const descriptionStl = `line-clamp-3 mt-3 mb-8 text-sm text-neutral-700 `
    const icon = `text-rose-300 transition-transform transition-colors duration-300 ease-in-out
                  hover:scale-120 hover:text-rose-500 active:scale-95`
    //
    
    return(
        <section className={container}>
            <img src={imageUrl} alt="a plant" className={imgPlant} />
            <section className={section1}>
                <img src={authorImageUrl} alt="avatar" className={imgPerson} />
                <p className={nameStl}>{name}</p>
                <BsThreeDotsVertical />
            </section>
            <section className={section2}>
                <h2 className={h2}>{header}</h2>
                <p className={descriptionStl}>{description}</p>
            </section>
            <section className={section3}>
                <p className={likesStl}>{likes} likes</p>
                <button onClick={() =>set(data.id)}>
                    {liked ? <FaHeart className={icon} /> : <FaRegHeart className={icon} />}
                </button>
            </section>
        </section>
    )
}