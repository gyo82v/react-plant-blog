import { FaRegHeart, FaHeart } from "react-icons/fa";
import { BsThreeDotsVertical } from "react-icons/bs";


export default function Card({data, set}){
    const {header, imageUrl, authorImageUrl, likes, description, name, liked} = data
    //tailwind
    const container = `w-80 rounded-lg shadow-lg transition-shadow duration-400 ease-in-out
                       hover:shadow-xl`
    const section = `flex items-center px-4`
    const descriptionStl = `line-clamp-3 mt-3 mb-8 text-sm text-neutral-700 `
    const icon = `text-rose-300 transition-transform transition-colors duration-300 ease-in-out
                  hover:scale-120 hover:text-rose-500 active:scale-95`
    //
    
    return(
        <section className={container}>
            <img src={imageUrl} alt="a plant" className="rounded-t-lg opacity-80 hover:opacity-100" />
            <section className={`${section} my-3`}>
                <img src={authorImageUrl} alt="avatar" className="rounded-full h-10 w-10 mr-2" />
                <p className="text-slate-400 mr-auto">{name}</p>
                <BsThreeDotsVertical />
            </section>
            <section className="px-4">
                <h2 className="text-lg font-semibold text-slate-600">{header}</h2>
                <p className={descriptionStl}>{description}</p>
            </section>
            <section className={`${section} border-t border-slate-300 py-4`}>
                <p className="mr-auto text-slate-400">{likes} likes</p>
                <button onClick={() =>set(data.id)} aria-label={`click to ${liked ? "unlike" : "like"} the blog`}>
                    {liked ? <FaHeart className={icon} /> : <FaRegHeart className={icon} />}
                </button>
            </section>
        </section>
    )
}